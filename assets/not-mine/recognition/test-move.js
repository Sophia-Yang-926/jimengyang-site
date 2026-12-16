// Use the installation's own Teachable Machine export and recognition rules.
// This worker runs only when a visitor chooses a move. It has no camera feed.
'use strict';
importScripts('lib/tf.min.js','lib/teachablemachine-image.min.js','gates.js');

const labels = [null, REQUIRED_LABELS, MOUTH_LABELS, FRIEND_LABELS, X_LABELS];
const gates = [null, DoorGate, MouthGate, FriendGate, XGate];

async function load(scene) {
  await tf.setBackend('cpu');
  await tf.ready();
  const files=await Promise.all(['model.json','weights.bin','metadata.json'].map(async name=>{
    const response=await fetch(scene+'/'+name);
    if (!response.ok) throw new Error('Could not load '+name);
    return new File([await response.blob()],name);
  }));
  const classifier=await tmImage.loadFromFiles(...files);
  const classes=classifier.getClassLabels();
  if (classes.length!==labels[scene].length ||
      classes.some((name,index)=>name!==labels[scene][index])) {
    classifier.model.dispose();
    throw new Error('Wrong model for this scene');
  }
  return classifier;
}

// The input is already the full 224 px square. Use the same RGB normalization
// as tmImage.capture without a DOM canvas or WebGL on the main thread.
function predict(classifier,pixels) {
  return tf.tidy(()=>{
    const frame=tf.tensor3d(pixels,[224,224,4],'int32').slice([0,0,0],[224,224,3]);
    const input=frame.expandDims(0).toFloat().div(127).sub(1);
    const scores=classifier.model.predict(input).dataSync();
    return classifier.getClassLabels().map((className,i)=>({className,probability:scores[i]}));
  });
}

// Replay two static frames at known intervals. The timing is simulated, the
// scores come from the model. The gate must arm before accepting an action.
function replay(scene,rest,move) {
  const gate=new gates[scene]();
  function sample(scores,ms) {
    if (scene!==1) return gate.observePredictions(scores,ms,scene,true);
    const best=scores.reduce((a,b)=>a.probability>b.probability?a:b);
    return gate.observe(best.className,best.probability,ms,scene,true);
  }
  for (let ms=0;ms<=400;ms+=100) sample(rest,ms);
  for (let ms=500;ms<=1300;ms+=100) {
    const result=sample(move,ms);
    if (result) return result;
  }
  return false;
}

self.onmessage=async ({data:{scene,rest,move}})=>{
  let classifier;
  try {
    classifier=await load(scene);
    self.postMessage({loaded:true});
    const idle=predict(classifier,rest);
    const scores=predict(classifier,move);
    const fired=replay(scene,idle,scores);
    self.postMessage({fired,scores});
  } catch(error) {
    self.postMessage({error:error.message});
  } finally {
    classifier?.model.dispose();
  }
};
