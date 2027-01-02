(() => {
 const base='/assets/after/', key='after-the-exhibition'
 PROJECTS['not-mine'].next=key
 PROJECTS[key]={
  year:'2026', title:'After the Exhibition',type:'First-person VR experience',role:'Individual project',
  dates:'August–December 2026',tools:[['Blender','blender.svg'],['Unity','unity.svg'],['C#','csharp.svg']],
  cover:base+'care.jpg',coverAlt:'In the VR studio, a drill loosens the steel dome around a ceramic peach.',
  indexCover:{src:base+'care-gallery.jpg?v=ea371494e80d',alt:'A ceramic peach hangs in a steel cage beside a painting in the virtual gallery.'},
  preview:base+'care-return.mp4?v=8966a5786dd4',
  definition:'A first-person VR experience exploring the tension between artistic intent and the economics of preservation.',
  short:'I created a first-person VR experience exploring how unequal access to resources can limit artistic freedom.\n\nVisitors take on the role of an emerging artist. With limited funds and storage space, they dismantle works they’ve grown attached to and decide what to keep. Months later, they return to the gallery and see how those choices have changed what the works convey.',
  intro:'In the role of an emerging artist, visitors first explore the exhibition, then take it down. With limited funds and storage space, they decide what they are willing to sacrifice to preserve each work.',
  audience:'Artists, exhibition visitors, and the people and organizations that support the arts.',
  aim:'I want visitors to feel the emotional and financial pressure of deciding whether to keep works they have grown attached to.',
  aimLead:'Limited funds and space can restrict artists’ choice of materials and scale. Some ideas may never take shape,',
  aimFocus:'narrowing the range of cultural expression the public encounters.',
  next:'intimacy',film:{id:'ePw6er5KHFs',time:'2:22',poster:base+'film.jpg'},sections:[]
 }
 originalSizes[base+'care.jpg']=[2640,1648]
 originalSizes[base+'care-gallery.jpg']=[1440,810]
})()

window.loadAfterExhibition = (() => {
  const styles = [
  "after.css?v=0706cadc6869",
  "after-the-exhibition/research.css?v=741b72d12ba3",
  "after-the-exhibition/viewer.css?v=518733c90dbe",
  "after-the-exhibition/tech.css?v=4d7bc29dfd6d",
  "after-the-exhibition/basis.css?v=23fdf3891813",
  "after-the-exhibition/story.css?v=ca5edbcc2164",
  "after-the-exhibition/origin256.css?v=b79017f98b69",
  "after-the-exhibition/making256.css?v=d24278299244",
  "after-the-exhibition/budget256.css?v=b338c2c57cec",
  "after-the-exhibition/flow75.css?v=cca27a8a0452",
  "after-the-exhibition/visit256.css?v=2ed04911ec21",
  "after-the-exhibition/capacity40.css?v=18a95bdba3b4",
  "after-the-exhibition/packing256.css?v=0a3a05a1240a",
  "after-the-exhibition/gallery256.css?v=0b6ea17c3dd8",
  "after-the-exhibition/exhibit256.css?v=cccc804fa1e2",
  "after-the-exhibition/handling.css?v=c7d67b646af1",
  "after-the-exhibition/response.css?v=4251e9ed0a55",
  "after-the-exhibition/spaces27.css?v=1a6b1207f742",
  "after-the-exhibition/build42.css?v=069899af5a8b",
  "after-the-exhibition/rooms42.css?v=877af0d2565a",
  "after-the-exhibition/gesture27.css?v=9ec5710a3328",
  "after-the-exhibition/edition27.css?v=a7186d16ce00",
  "after-the-exhibition/edition28.css?v=598d31df67d7",
  "after-the-exhibition/edition29.css?v=3d292e2d4563",
  "after-the-exhibition/motion28.css?v=c0e25b73f84e",
  "after-the-exhibition/study36.css?v=b16c68a39ff5",
  "after-the-exhibition/metal44.css?v=3346e5122228",
  "after-the-exhibition/refine44.css?v=6efdc8e6c2e0",
  "after-the-exhibition/model66.css?v=4229e12b15ed",
  "after-the-exhibition/spaces66.css?v=ff0b8e63e3ae"
]
  const scripts = [
  "after-the-exhibition/ledger.js?v=ca84e300007e",
  "after-the-exhibition/research.js?v=b70f48b08210",
  "after-the-exhibition/viewer.js?v=d5f3bfe8639e",
  "after-the-exhibition/space/gallery.js?v=667513316a01",
  "after-the-exhibition/tech.js?v=a5f32203f23c",
  "after-the-exhibition/basis.js?v=2906953d99c3",
  "after-the-exhibition/story.js?v=a7f44a3ee71c",
  "after-the-exhibition/plates28.js?v=958cf36f7ec7",
  "after-the-exhibition/field27.js?v=37d676ac0e4d",
  "after-the-exhibition/field256.js?v=7a15eb5e1427",
  "after-the-exhibition/origin256.js?v=e330ad32b044",
  "after-the-exhibition/motion28.js?v=8caec1fb56c5",
  "after-the-exhibition/reference36.js?v=3bfcd5fda7c8",
  "after-the-exhibition/study36.js?v=13ac079b532c",
  "after-the-exhibition/making256.js?v=05a1513b5803",
  "after-the-exhibition/budget256.js?v=77ccc0a96c19",
  "after-the-exhibition/flow75.js?v=4a07a8e1903e",
  "after-the-exhibition/visit256.js?v=d22e8246ca2d",
  "after-the-exhibition/packing256.js?v=6b9f5ce134ba",
  "after-the-exhibition/references29.js?v=249a8a67d3e6",
  "after-the-exhibition/capacity40.js?v=3e24ac41bb73",
  "after-the-exhibition/condition256.js?v=6166578d0901",
  "after-the-exhibition/gesture256.js?v=15570d795d11",
  "after-the-exhibition/handling.js?v=75c324e585f7",
  "after-the-exhibition/build42.js?v=dc7549b960e3",
  "after-the-exhibition/rooms42.js?v=b210e2c577f8",
  "after-the-exhibition/panel43.js?v=786515c664fe",
  "after-the-exhibition/bench43.js?v=4f35af000277",
  "after-the-exhibition/air43.js?v=ac963efe8390",
  "after-the-exhibition/spaces27.js?v=21ac1ed13654",
  "after.js?v=fc1ec7e377fe"
]
  let pending
  function load(path, style) {
    return new Promise((resolve,reject)=>{
      const node = document.createElement(style ? 'link' : 'script')
      node.onload = resolve
      node.onerror = () => reject(new Error(path))
      if (style) {node.rel = 'stylesheet'; node.href = '/'+path}
      else {node.async = false; node.src = '/'+path}
      document.head.append(node)
    })
  }
  return () => pending ||= Promise.all([...styles.map(p=>load(p,true)),...scripts.map(p=>load(p,false))])
})()
