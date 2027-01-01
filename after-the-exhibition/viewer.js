window.mountATEImages=(root,listen,cleanups)=>{
 const zh=false
 const lightbox=img=>{
  if(img.classList.contains('exhibit-img'))return
  if(img.closest('a,button,.ate-wipe,.m256-wipe,.lab-plan,[role="slider"],.ate-cloud'))return
  img.classList.add('exhibit-img');img.tabIndex=0;img.setAttribute('role','button')
  img.title=zh?'查看大图':'Enlarge image'
 }
 const mark=node=>{
  if(node.nodeType!==1)return
  if(node.matches('img'))lightbox(node)
  node.querySelectorAll('img').forEach(lightbox)
 }
 root.querySelectorAll('.ate-section').forEach(mark)
 const pics=new MutationObserver(muts=>muts.forEach(m=>m.addedNodes.forEach(mark)))
 pics.observe(root,{childList:true,subtree:true});cleanups.push(()=>pics.disconnect())
 function enlarge(e){
  if(!e.target.matches('img.exhibit-img'))return
  const pic=e.target
  if(pic.naturalWidth>0)showImages([{alt:pic.alt,src:pic.currentSrc||pic.src}],pic.alt,pic)
 }
 listen(root,'click',enlarge);listen(root,'keydown',e=>{if(e.target.matches('img.exhibit-img')&&[' ','Enter'].includes(e.key)){e.preventDefault();enlarge(e)}})
}
