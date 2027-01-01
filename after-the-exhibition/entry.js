(() => {
 const base='/assets/after/', key='after-the-exhibition'
 PROJECTS['not-mine'].next=key
 PROJECTS[key]={
  year:'2026', title:'After the Exhibition',type:'First-person VR experience',role:'Individual project',
  dates:'August–December 2026',tools:[['Blender','blender.svg'],['Unity','unity.svg'],['C#','csharp.svg']],
  cover:base+'care.jpg',preview:base+'turn.mp4',coverAlt:'In the VR studio, a drill loosens the steel dome around a ceramic peach.',
  definition:'A first-person VR experience exploring the tension between artistic intent and the economics of preservation.',
  short:'When an exhibition closes, what can an artist afford to keep?\n\nVisitors divide a limited budget among artworks. Their choices change the condition of each piece and what returns to the gallery.',
  intro:'Visitors take on the role of an emerging artist. They pack and store their work on a fixed budget, then assess its condition and decide what they can afford to exhibit again.',
  audience:'Artists, exhibition visitors, and the people and organizations that support the arts.',
  aim:'I want visitors to experience the pressure of deciding what to preserve when they cannot afford to keep everything. As they return to the gallery, I hope they will consider how unequal access to resources shapes whose work survives and what the public ultimately gets to see.',
  next:'intimacy',film:{id:'ePw6er5KHFs',time:'2:22',poster:base+'film.jpg'},sections:[]
 }
 originalSizes[base+'care.jpg']=[2640,1648]
})()

window.loadAfterExhibition = (() => {
  const styles = [
  "after.css?v=2530a6949fdb",
  "after-the-exhibition/research.css?v=741b72d12ba3",
  "after-the-exhibition/viewer.css?v=518733c90dbe",
  "after-the-exhibition/tech.css?v=4d7bc29dfd6d",
  "after-the-exhibition/basis.css?v=23fdf3891813",
  "after-the-exhibition/story.css?v=dbea798b1ad6",
  "after-the-exhibition/origin256.css?v=4675889b1a33",
  "after-the-exhibition/making256.css?v=a879d7b45c82",
  "after-the-exhibition/budget256.css?v=155e47e48406",
  "after-the-exhibition/visit256.css?v=ad4b5dedb8a9",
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
  "after-the-exhibition/edition27.css?v=e945fded91d7",
  "after-the-exhibition/edition28.css?v=598d31df67d7",
  "after-the-exhibition/edition29.css?v=e4bbbeb74f51",
  "after-the-exhibition/motion28.css?v=c0e25b73f84e",
  "after-the-exhibition/study36.css?v=b16c68a39ff5",
  "after-the-exhibition/metal44.css?v=3346e5122228",
  "after-the-exhibition/refine44.css?v=6efdc8e6c2e0",
  "after-the-exhibition/model66.css?v=4229e12b15ed",
  "after-the-exhibition/spaces66.css?v=ff0b8e63e3ae"
]
  const scripts = [
  "after-the-exhibition/ledger.js?v=ca84e300007e",
  "after-the-exhibition/research.js?v=dc69d689e534",
  "after-the-exhibition/viewer.js?v=d5f3bfe8639e",
  "after-the-exhibition/space/gallery.js?v=8268dc2b1164",
  "after-the-exhibition/tech.js?v=a5f32203f23c",
  "after-the-exhibition/basis.js?v=5e2a3f84677e",
  "after-the-exhibition/story.js?v=20ee92894ca7",
  "after-the-exhibition/plates28.js?v=958cf36f7ec7",
  "after-the-exhibition/field27.js?v=37d676ac0e4d",
  "after-the-exhibition/field256.js?v=7a15eb5e1427",
  "after-the-exhibition/origin256.js?v=2fb262c519c7",
  "after-the-exhibition/motion28.js?v=85f4bafa8ed9",
  "after-the-exhibition/reference36.js?v=3bfcd5fda7c8",
  "after-the-exhibition/study36.js?v=d9edad36dbf5",
  "after-the-exhibition/making256.js?v=74fdb2ddef36",
  "after-the-exhibition/budget256.js?v=65919b1de4b7",
  "after-the-exhibition/visit256.js?v=dc60161e2eed",
  "after-the-exhibition/packing256.js?v=8772a35e1876",
  "after-the-exhibition/references29.js?v=249a8a67d3e6",
  "after-the-exhibition/capacity40.js?v=d60ecb6fa173",
  "after-the-exhibition/condition256.js?v=2a6709e05007",
  "after-the-exhibition/gesture256.js?v=7d93277e8225",
  "after-the-exhibition/handling.js?v=75c324e585f7",
  "after-the-exhibition/build42.js?v=03d47915220a",
  "after-the-exhibition/rooms42.js?v=b210e2c577f8",
  "after-the-exhibition/panel43.js?v=786515c664fe",
  "after-the-exhibition/bench43.js?v=4f35af000277",
  "after-the-exhibition/air43.js?v=ac963efe8390",
  "after-the-exhibition/spaces27.js?v=4f509d116f4c",
  "after.js?v=9f12cda4be99"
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
