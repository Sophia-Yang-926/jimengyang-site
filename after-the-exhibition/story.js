// Chapter 09. Report the two formats together, as the survey means were supplied.
;(()=>{
const zh=false
const t=(en,cn)=>zh?cn:en
const headset=7,web=10,total=headset+web
const ratings=[
 [4.2,t('Preservation costs kept me from showing the work as intended.','保存成本使我无法按原定构想展出作品。')],
 [4.0,t('The timing of an invitation affected which work I prioritized.','收到参展邀请的时间影响了我优先处理哪件作品。')],
 [4.7,t('I could trace a change in a work’s condition to a choice I made.','我能把作品的状态变化追溯到自己做过的选择。')],
 [4.6,t('Available resources influenced which works I chose to exhibit.','可用资源影响了我最终选择展出哪些作品。')]
]
// Position marks on the original agreement scale, which starts at 1.
const means=`<figure class="rs-means" aria-labelledby="means64">
  <figcaption id="means64">${t('Mean agreement across both formats','两种体验方式的合并均分')}</figcaption>
  <ol>${ratings.map(([score,question],i)=>`<li style="--at:${(score-1)*25}%;--order:${i}">
    <span>${question}</span>
    <span aria-hidden="true" class="rs-rule"><b></b></span>
    <strong>${score.toFixed(1)}<span class="rs-unit">${t(' out of 5',' 分，满分 5 分')}</span></strong>
  </li>`).join('')}</ol>
  <div class="scale64"><div>${[t('1 Strongly disagree','1 非常不同意'),t('3 Neutral','3 中立'),t('5 Strongly agree','5 非常同意')].map(x=>`<span>${x}</span>`).join('')}</div></div>
</figure>`

const feedback=`<div class="st-feedback" translate="no">
 <div id="ate-results" class="lab-block chapter64">
  <h3>${t('User testing','用户测试')}</h3>
  <p>${t(`I surveyed ${total} participants after the experience. Seven used a VR headset and ten played in a browser.`,`体验结束后，我收集了 ${total} 份问卷，其中 ${headset} 位参与者使用 VR 头显，${web} 位通过网页试玩。`)}</p>
  ${means}
  <p>${t(`Asked how these constraints might affect their own practice, one participant said they might make work that was easier and cheaper to store. Participants also said gallery funding might change their decisions, though they doubted they could count on it.`,`谈到自己的创作时，一位参与者说，今后可能会优先做更容易存放、保存成本更低的作品。也有参与者认为，画廊的资助可能改变自己的决定，但对能否获得支持并没有把握。`)}</p>
 </div>
</div>`

// The stages illustrate a proposed comparison. They do not imply a measured outcome.
const ink=content=>`<svg aria-hidden="true" focusable="false" width="180" height="108" viewBox="0 0 180 108" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`
const sketch=ink(`
 <path stroke="none" fill="#ede5d6" d="M9 69 76 23l89 22-69 51z"/>
 <path fill="#d3b998" d="m11 62 67-44 84 20v7L94 91 11 69z"/>
 <path fill="#fffdf7" d="m11 62 67-44 84 20-68 46zM11 62l83 22v5L11 67zM94 84l68-46v5L94 89z"/>
 <path stroke-width=".7" d="m13 65 81 21 67-45M23 54l84 21M32 55l39-25 62 15-39 25z"/>
 <path stroke-width=".95" d="m50 55 24-16 39 10-25 16zM50 55v-4l24-16 39 10v4M50 51l39 10 24-16M89 61v4m-3-22-17 11m30-9L81 57M63 43l23 10" />
 <path stroke="#ac492a" stroke-width="1.35" d="M72 39c-12 0-15 11-6 13s17-11 6-13Zm18 4c-10-1-15 12-6 13 7 1 18-11 6-13Z"/>
 <g transform="rotate(14 107 26)">
  <path fill="#f9e8cb" d="M46 22l15-3h95v7H61z"/>
  <path fill="#a64023" stroke="none" d="M46 22l5-1v2zM61 19h88v7H61l4-3-4-1 4-1Z"/>
  <path d="M61 19h95v7H61m1-4h87m0-3v7m-3-7v7"/>
 </g>`)
const gallery=ink(`
 <path stroke="none" fill="#ede5d6" d="M14 71l60-14 90 15-62 26Z"/>
 <path fill="#fffcf6" d="M17 70V34l55-22 90 16v44L72 57z"/>
 <path fill="#f4eddf" d="M17 70V34l55-22v45z"/>
 <path stroke-width=".75" d="m9 72 8-2m145 2 9 2M22 73l78 22 61-20M23 35l44-17M78 16l78 14"/>
 <path fill="#f2e4d3" d="m29 40 24-9v17l-24 8zm60-8 17 3v12l-17-3zm22 4 17 3v12l-17-3zm22 4 17 3v12l-17-3z"/>
 <path stroke-width=".9" stroke="#ab462a" d="m31 51 7-7 5 2 8-10m39 5 8-4 6 7m9 1 7-4 5 6m11-2 8 6 4-4"/>
 <path fill="#fffdf7" d="m66 70 17-5 33 6v6l-17 6-33-7z"/>
 <path fill="#dfcfb7" d="m99 76 17-5v6l-17 6z"/>
 <path d="m66 70 33 6m-18-6V58m19 15V61"/>
 <g stroke="#a64023" stroke-width="1.65"><ellipse cx="81" cy="57" rx="8" ry="11"/><ellipse cx="100" cy="61" rx="8" ry="11"/></g>
 <path stroke-width=".8" d="m75 50 11 14m-12-4 13-5m7-1 12 14m-12-4 13-5"/>
`)
const storage=ink(`
 <path stroke="none" fill="#ede5d6" d="m12 76 68-17 91 13-60 25z"/>
 <path fill="#f1e4d2" d="m25 27 43-13 68 13v48L92 91 25 76z"/>
 <path fill="#d5b998" d="M92 41 136 27v48L92 91Z"/>
 <path fill="#fffaf1" d="m25 27 43-13 68 13-44 14z"/>
 <path d="M25 33l67 14 44-14m0 35L92 84 25 70M31 35v36m6-35v35m43-27v38m6-36v37m12 0V45m30 26V36M36 65l44-14m-43 1 43 22" stroke-width=".85"/>
 <path fill="#faf6ea" d="m46 45 13 3v10l-13-3z"/>
 <path stroke-width="1" stroke="#ab4427" d="m49 49 7 2m-7 1 5 1"/>
 <path fill="#f4e9d9" d="m102 63 24-9 31 6v23l-24 10-31-7z"/>
 <path fill="#ddc8ad" d="m133 70 24-10v23l-24 10Z"/>
 <path fill="#fffaf0" d="m102 63 24-9 31 6-24 10z"/>
 <path fill="#b04b30" stroke="none" d="m115 66 25-9 5 1-24 9v8l-6-1z"/>
 <path d="m103 63 30 7 24-10" stroke-width=".8"/>
`)
const timing=`<figure class="timing64" aria-labelledby="timing64">
 <figcaption id="timing64">${t('In one experiment, both groups would receive the same storage allowance. Only the timing of the announcement would change.','我计划为两组参与者提供等额的仓储补助，唯一的区别是他们何时得知这笔支持。')}</figcaption>
 <ol>
  <li>${sketch}<span>${t('Initial concept','构思作品')}</span><strong>${t('Group A learns of the allowance','A 组得知补助')}</strong></li>
  <li>${gallery}<span>${t('Exhibition opens','展览开幕')}</span></li>
  <li>${storage}<span>${t('Exhibition closes','展览结束')}</span><strong>${t('Group B learns of the allowance','B 组得知补助')}</strong></li>
 </ol>
</figure>`
const next=`<div translate="no">
 <div class="lab-block chapter64">
  <h3>${t('What the simulation leaves out','模拟中看不见的创作选择')}</h3>
  <p>${t(`Making work that costs less to store is a sensible response to the rules I wrote. I gave visitors a say in how to spend the money, yet I took for granted that the artist would bear the cost.`,`在我设定的规则下，选择创作更容易保存的作品很合理。我让观众决定如何分配经费，却预先认定了保存费用应由艺术家承担。`)}</p>
  <p class="insight64">${t(`My simulation begins in a gallery full of finished works. It can reveal what disappears between exhibitions. What it leaves unseen are the ideas artists abandon before they even begin, knowing they cannot afford to preserve the work.`,`我的模拟从一座陈列着已完成作品的展厅开始。它能够揭示哪些作品在两次展览之间消失，却无法呈现那些艺术家因预见到自己无力承担保存成本，在动手创作之前就已经放弃的构想。`)}</p>
 </div>
 <div class="lab-block chapter64">
  <h3>${t('Future directions','未来方向')}</h3>
  <p>${t(`In the next version, visitors would start with a sketch and use one budget to make, exhibit and store the work. I would vary the funding and shared facilities available to them.`,`下一版将从草图开始。观众需要用同一笔经费安排创作、展览和保存。我会改变他们能获得的资助和可使用的共享设施。`)}</p>
  ${timing}
  <p>${t(`I would compare the ideas each group pursues, revises or abandons to see whether knowing about support early gives artists more freedom to experiment.`,`我会比较两组参与者各自保留、修改或放弃了哪些构想，观察提前得知补助的消息，是否让他们更愿意尝试原本因成本而犹豫的创作。`)}</p>
 </div>
</div>`
window.ATEStory={feedback,next}
})()
