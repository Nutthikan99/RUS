/* ============================================================
   RUS Navigation — เมนูด้านซ้าย (แหล่งข้อมูลกลาง)
   ระบบทะเบียนและประมวลผล มทร.สุวรรณภูมิ
   แก้เมนู/STEP/หน้าจอ ที่ไฟล์นี้ที่เดียว มีผลทุกหน้า
   ------------------------------------------------------------
   วิธีใช้ในแต่ละหน้า HTML:
     (div id=navSystems)           <- ที่วางเมนู (ใน sidebar)
     (script) window.ACTIVE_LEAF="ชื่อเมนูย่อยของหน้านี้"; (/script)
     (script src=rus-faculty.js)
     (script src=rus-nav.js)     <- โหลดหลัง ACTIVE_LEAF
   ============================================================ */

const systems=[
 {n:1,name:"รับสมัครและรายงานตัว",icon:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 11l-3 3-1.5-1.5"/>',
  groups:[
   {g:"STEP 1 เตรียมระบบรับสมัคร",items:["ตั้งค่ารอบและปีการศึกษา","เปิดหลักสูตร/สาขา/จำนวนรับ","กำหนดคุณสมบัติและกรรมการ"]},
   {g:"STEP 2 จัดการบัญชีผู้สมัคร",items:["จัดการบัญชีผู้สมัคร"]},
   {g:"STEP 3 สมัครเรียนออนไลน์",items:["แบบฟอร์มใบสมัคร","อัปโหลดเอกสารและส่งใบสมัคร"]},
   {g:"STEP 4 ชำระค่าสมัคร",items:["ใบแจ้งหนี้และชำระเงิน","ตรวจสอบและออกใบเสร็จ"]},
   {g:"STEP 5 ตรวจสอบคุณสมบัติ",items:["ตรวจสอบคุณสมบัติผู้สมัคร"]},
   {g:"STEP 6 คัดเลือกผู้สมัคร",items:["ตรวจและให้คะแนนใบสมัคร","สัมภาษณ์และสรุปผล"]},
   {g:"STEP 7 ประกาศผล",items:["อนุมัติและประกาศผล"]},
   {g:"STEP 8 ยืนยันสิทธิ์",items:["ยืนยัน/สละสิทธิ์เข้าศึกษา"]},
   {g:"STEP 9 รายงานตัว",items:["เปิดรอบรายงานตัว","กรอกข้อมูลและอัปโหลดเอกสาร"]},
   {g:"STEP 10 ขึ้นทะเบียนนักศึกษา",items:["ออกรหัสและขึ้นทะเบียน"]},
   {g:"STEP 11 รายงานและส่งต่อ",items:["รายงานและสถิติ"]},
  ]},
 {n:2,name:"ระบบลงทะเบียน",icon:'<path d="M9 11l3 3 8-8"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  groups:[
   {g:"STEP 1 ปีการศึกษาและปฏิทิน",items:["ตั้งค่าปีการศึกษาและปฏิทิน"]},
   {g:"STEP 2 หลักสูตรและแผนการเรียน",items:["จัดการหลักสูตรและรายวิชา"]},
   {g:"STEP 3 เปิดรายวิชาและ Section",items:["เปิดรายวิชาและ Section"]},
   {g:"STEP 4 ตรวจสอบก่อนเปิดลงทะเบียน",items:["ตรวจสอบความพร้อมก่อนเปิด"]},
   {g:"STEP 5 ตรวจสิทธิ์การลงทะเบียน",items:["เข้าสู่ระบบและตรวจสิทธิ์"]},
   {g:"STEP 6 ลงทะเบียนตามแผน",items:["ลงทะเบียนตามแผนการเรียน"]},
   {g:"STEP 7 ลงทะเบียน Section/ต่างศูนย์",items:["จองรายวิชาข้ามศูนย์"]},
   {g:"STEP 8 ตรวจสอบเงื่อนไข",items:["ตรวจสอบเงื่อนไขการลงทะเบียน"]},
   {g:"STEP 9 อาจารย์อนุมัติ",items:["อนุมัติการลงทะเบียน"]},
   {g:"STEP 10 ใบลงทะเบียนและ Pay-In",items:["พิมพ์ใบลงทะเบียนและ Pay-In"]},
   {g:"STEP 11 ชำระเงินและยืนยัน",items:["ชำระเงินและยืนยันสถานะ"]},
   {g:"STEP 12 ใบเสร็จและประวัติการเงิน",items:["ใบเสร็จและประวัติการเงิน"]},
   {g:"STEP 13 เพิ่ม-ถอน-เปลี่ยนกลุ่ม",items:["เพิ่ม ถอน เปลี่ยนกลุ่มเรียน"]},
   {g:"STEP 14 ข้อมูลและสถานภาพ",items:["ข้อมูลและสถานภาพนักศึกษา"]},
   {g:"STEP 15 รายงานและ Dashboard",items:["รายงานและ Dashboard"]},
  ]},
 {n:3,name:"ประมวลผลการศึกษา",icon:'<path d="M3 3v18h18"/><path d="M7 14l3-3 3 3 5-6"/>',
  groups:[
   {g:"STEP 1 เตรียมข้อมูลประมวลผล",items:["ตั้งค่าการประมวลผล"]},
   {g:"STEP 2 รายวิชาและผู้สอน",items:["จัดการรายวิชาและผู้สอน"]},
   {g:"STEP 3 คะแนนระหว่างภาค",items:["บันทึกคะแนนระหว่างภาค"]},
   {g:"STEP 4 คะแนนปลายภาค",items:["บันทึกคะแนนปลายภาค"]},
   {g:"STEP 5 คำนวณผลการเรียน",items:["คำนวณและตัดเกรด"]},
   {g:"STEP 6 ส่งผลการเรียน",items:["ส่งผลการเรียน"]},
   {g:"STEP 7 อนุมัติผลการเรียน",items:["อนุมัติผลการเรียน"]},
   {g:"STEP 8 ประกาศผลการเรียน",items:["ประกาศผลการเรียน"]},
   {g:"STEP 9 แก้ไขผลการเรียน",items:["แก้ไขผลและเกรด I"]},
   {g:"STEP 10 GPA และ GPAX",items:["ประมวลผล GPA / GPAX"]},
   {g:"STEP 11 สถานภาพนักศึกษา",items:["ประมวลผลสถานภาพ"]},
   {g:"STEP 12 สำเร็จการศึกษา",items:["ตรวจสอบสำเร็จการศึกษา"]},
   {g:"STEP 13 ประวัติการศึกษา",items:["ประวัติการศึกษา"]},
   {g:"STEP 14 รายงานและ Dashboard",items:["รายงานและ Dashboard"]},
  ]},
 {n:4,name:"เอกสารและงานบริการ",icon:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h4"/>',
  groups:[
   {g:"STEP 1 ประเภทเอกสารและค่าธรรมเนียม",items:["ตั้งค่าประเภทเอกสาร"]},
   {g:"STEP 2 ยื่นคำร้องขอเอกสาร",items:["ยื่นคำขอเอกสาร"]},
   {g:"STEP 3 ตรวจสอบคำร้อง",items:["ตรวจสอบคำขอ"]},
   {g:"STEP 4 อนุมัติคำร้อง",items:["อนุมัติคำขอ"]},
   {g:"STEP 5 ชำระค่าธรรมเนียม",items:["ชำระค่าธรรมเนียม"]},
   {g:"STEP 6 จัดทำเอกสาร",items:["จัดทำเอกสาร"]},
   {g:"STEP 7 รับรองและลายมือชื่อดิจิทัล",items:["รับรองและลงนามดิจิทัล"]},
   {g:"STEP 8 จัดส่งเอกสาร",items:["จัดส่งเอกสาร"]},
   {g:"STEP 9 ดาวน์โหลดออนไลน์",items:["ดาวน์โหลดเอกสาร"]},
   {g:"STEP 10 ติดตามสถานะ",items:["ติดตามสถานะคำขอ"]},
   {g:"STEP 11 ตรวจสอบความถูกต้อง",items:["ตรวจสอบเอกสารดิจิทัล"]},
   {g:"STEP 12 ประวัติการขอเอกสาร",items:["ประวัติการขอเอกสาร"]},
   {g:"STEP 13 Student Self-Service",items:["บริการตนเองนักศึกษา"]},
   {g:"STEP 14 รายงานและ Dashboard",items:["รายงานและ Dashboard"]},
  ]},
 {n:5,name:"การเงินและค่าธรรมเนียม",icon:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  groups:[
   {g:"STEP 1 โครงสร้างค่าธรรมเนียม",items:["ตั้งค่าโครงสร้างค่าธรรมเนียม"]},
   {g:"STEP 2 สร้างภาระค่าใช้จ่าย",items:["สร้างภาระค่าใช้จ่าย"]},
   {g:"STEP 3 ออกใบแจ้งหนี้",items:["ออกใบแจ้งหนี้"]},
   {g:"STEP 4 การชำระเงิน",items:["รับชำระเงิน"]},
   {g:"STEP 5 ตรวจสอบและกระทบยอด",items:["ตรวจสอบและกระทบยอด"]},
   {g:"STEP 6 ใบเสร็จและเอกสารการเงิน",items:["ใบเสร็จและเอกสารการเงิน"]},
   {g:"STEP 7 ทุนและส่วนลด",items:["ทุนการศึกษาและส่วนลด"]},
   {g:"STEP 8 ผ่อนชำระ",items:["ผ่อนชำระค่าเล่าเรียน"]},
   {g:"STEP 9 หนี้ค้างและค่าปรับ",items:["หนี้ค้างและค่าปรับ"]},
   {g:"STEP 10 คืนเงินและปรับบัญชี",items:["คืนเงินและปรับบัญชี"]},
   {g:"STEP 11 บัญชีลูกหนี้นักศึกษา",items:["บัญชีลูกหนี้ (Ledger)"]},
   {g:"STEP 12 Self-Service Finance",items:["บริการการเงินนักศึกษา"]},
   {g:"STEP 13 รายงานการเงิน",items:["รายงานการเงิน"]},
   {g:"STEP 14 Dashboard และ Analytics",items:["Dashboard ผู้บริหาร"]},
  ]},
 {n:6,name:"คำร้องออนไลน์",icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/>',
  groups:[
   {g:"STEP 1 ประเภทคำร้องและ Workflow",items:["ตั้งค่าคำร้องและ Workflow"]},
   {g:"STEP 2 ยื่นคำร้องออนไลน์",items:["ยื่นคำร้องออนไลน์"]},
   {g:"STEP 3 ตรวจสอบข้อมูลคำร้อง",items:["ตรวจสอบคำร้อง"]},
   {g:"STEP 4 Workflow Routing",items:["ส่งต่อตาม Workflow"]},
   {g:"STEP 5 อนุมัติระดับอาจารย์ที่ปรึกษา",items:["อนุมัติ: อาจารย์ที่ปรึกษา"]},
   {g:"STEP 6 อนุมัติระดับคณะ",items:["อนุมัติ: คณะ"]},
   {g:"STEP 7 อนุมัติระดับมหาวิทยาลัย",items:["อนุมัติ: มหาวิทยาลัย"]},
   {g:"STEP 8 e-Signature",items:["ลงนามดิจิทัล"]},
   {g:"STEP 9 ดำเนินการตามคำร้อง",items:["ดำเนินการตามคำร้อง"]},
   {g:"STEP 10 ติดตามสถานะ",items:["ติดตามสถานะคำร้อง"]},
   {g:"STEP 11 แจ้งเตือนและสื่อสาร",items:["แจ้งเตือนและสื่อสาร"]},
   {g:"STEP 12 ประวัติและ Audit Trail",items:["ประวัติและ Audit Trail"]},
   {g:"STEP 13 Self-Service Request",items:["ศูนย์คำร้องนักศึกษา"]},
   {g:"STEP 14 รายงานและ Dashboard",items:["รายงานและ Dashboard"]},
  ]},
 {n:7,name:"เทียบโอนผลการศึกษา",icon:'<path d="M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7"/>',
  groups:[
   {g:"STEP 1 หลักสูตรและเกณฑ์เทียบโอน",items:["ตั้งค่าเกณฑ์เทียบโอน"]},
   {g:"STEP 2 รายวิชาเทียบเคียง",items:["จัดการรายวิชาเทียบเคียง"]},
   {g:"STEP 3 ยื่นคำร้องเทียบโอน",items:["ยื่นคำร้องเทียบโอน"]},
   {g:"STEP 4 ตรวจสอบเอกสารและคุณสมบัติ",items:["ตรวจสอบเอกสาร"]},
   {g:"STEP 5 วิเคราะห์และเปรียบเทียบ",items:["วิเคราะห์รายวิชา"]},
   {g:"STEP 6 พิจารณาระดับผู้สอน",items:["พิจารณา: อาจารย์ผู้สอน"]},
   {g:"STEP 7 พิจารณาระดับหลักสูตร/คณะ",items:["พิจารณา: หลักสูตร/คณะ"]},
   {g:"STEP 8 อนุมัติผลเทียบโอน",items:["อนุมัติผลเทียบโอน"]},
   {g:"STEP 9 บันทึกเข้าระบบทะเบียน",items:["บันทึกผลเข้าทะเบียน"]},
   {g:"STEP 10 Credit Bank",items:["จัดการ Credit Bank"]},
   {g:"STEP 11 ติดตามและแจ้งผล",items:["ติดตามและแจ้งผล"]},
   {g:"STEP 12 ประวัติและ Audit Trail",items:["ประวัติและ Audit Trail"]},
   {g:"STEP 13 Self-Service Transfer",items:["ศูนย์เทียบโอนนักศึกษา"]},
   {g:"STEP 14 รายงานและ Dashboard",items:["รายงานและ Dashboard"]},
  ]},
 {n:8,name:"สหกิจศึกษา",icon:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  groups:[
   {g:"STEP 1 ข้อมูลสถานประกอบการ",items:["จัดการสถานประกอบการ"]},
   {g:"STEP 2 หลักสูตรและเกณฑ์สหกิจ",items:["ตั้งค่าเกณฑ์สหกิจ"]},
   {g:"STEP 3 เตรียมความพร้อมนักศึกษา",items:["เตรียมความพร้อมนักศึกษา"]},
   {g:"STEP 4 รับสมัครและคัดเลือก",items:["รับสมัครและคัดเลือก"]},
   {g:"STEP 5 รับตำแหน่งงาน/โครงการ",items:["รับตำแหน่งงานจากสถานประกอบการ"]},
   {g:"STEP 6 สมัครงานและจับคู่",items:["สมัครงานและจับคู่"]},
   {g:"STEP 7 อนุมัติออกสหกิจ",items:["อนุมัติการออกสหกิจ"]},
   {g:"STEP 8 ปฏิบัติงานสหกิจ/ฝึกงาน",items:["บันทึกการปฏิบัติงาน"]},
   {g:"STEP 9 นิเทศงานและติดตาม",items:["นิเทศงานและติดตามผล"]},
   {g:"STEP 10 ประเมินผลนักศึกษา",items:["ประเมินผลนักศึกษา"]},
   {g:"STEP 11 ประเมินสถานประกอบการ",items:["ประเมินสถานประกอบการ"]},
   {g:"STEP 12 รายงานผลและปิดโครงการ",items:["รายงานและปิดโครงการ"]},
   {g:"STEP 13 Self-Service Portal",items:["พอร์ทัลนักศึกษา/สถานประกอบการ"]},
   {g:"STEP 14 Dashboard และ Analytics",items:["Dashboard และ Analytics"]},
  ]},
 {n:9,name:"บัณฑิตศึกษา",icon:'<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1 2 3 6 3s6-2 6-3v-5"/>',
  groups:[
   {g:"STEP 1 หลักสูตรบัณฑิตศึกษา",items:["จัดการหลักสูตรบัณฑิตศึกษา"]},
   {g:"STEP 2 อาจารย์ที่ปรึกษาและกรรมการ",items:["จัดการอาจารย์และกรรมการ"]},
   {g:"STEP 3 แผนการศึกษา",items:["จัดการแผนการศึกษา"]},
   {g:"STEP 4 หัวข้อวิทยานิพนธ์/สารนิพนธ์",items:["จัดการหัวข้อวิจัย"]},
   {g:"STEP 5 เสนอและอนุมัติเค้าโครง",items:["เสนอและอนุมัติเค้าโครง"]},
   {g:"STEP 6 ดำเนินการวิจัยและติดตาม",items:["ติดตามความก้าวหน้า"]},
   {g:"STEP 7 ตรวจคัดลอกผลงาน",items:["ตรวจการคัดลอกผลงาน"]},
   {g:"STEP 8 สอบเค้าโครงและสอบป้องกัน",items:["จัดการสอบวิทยานิพนธ์"]},
   {g:"STEP 9 ตีพิมพ์ผลงาน",items:["บันทึกการตีพิมพ์"]},
   {g:"STEP 10 ส่งเล่มและ e-Thesis",items:["ส่งเล่มและ e-Thesis"]},
   {g:"STEP 11 ขอสำเร็จการศึกษา",items:["ขอสำเร็จการศึกษา"]},
   {g:"STEP 12 Self-Service",items:["บริการตนเองนักศึกษา"]},
   {g:"STEP 13 ประวัติและ Audit Trail",items:["ประวัติและ Audit Trail"]},
   {g:"STEP 14 Dashboard และ Analytics",items:["Dashboard และ Analytics"]},
  ]},
];


/* ---------- สร้างเมนูจาก systems[] ---------- */
(function(){
  const wrap=document.getElementById('navSystems');
  if(!wrap) return;
  const ACTIVE=window.ACTIVE_LEAF||'';
  const curFile=(location.pathname.split('/').pop()||'').toLowerCase();

  systems.forEach((s,si)=>{
    // ----- ชั้น 1: ระบบงาน -----
    const parent=document.createElement('button');
    parent.className='nav-parent';
    parent.setAttribute('data-label',s.n+'. '+s.name);
    parent.innerHTML=`<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${s.icon}</svg></span>
      <span class="txt">${s.name}</span>
      <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>`;
    const submenu=document.createElement('div');
    submenu.className='submenu';

    s.groups.forEach((grp,gi)=>{
      const single=grp.items.length===1;
      const stepMatch=grp.g.match(/STEP\s+(\d+)/);
      const stepNo=stepMatch?String(stepMatch[1]).padStart(2,'0'):'00';
      const sysNo=s.n;
      const gBtn=document.createElement('button');
      gBtn.className=single?'nav-group2 single':'nav-group2';

      if(single){
        // STEP หน้าเดียว → ลิงก์ตรง รหัส = ระบบ+STEP+0
        const href=`${sysNo}${stepNo}0.html`;
        gBtn.innerHTML=`<span class="g-cn">${grp.g}</span>`;
        gBtn.setAttribute('data-href',href);
        // ไฮไลต์เมื่อหน้าปัจจุบันคือหน้านี้ (รวมหน้าลูก เช่น 1020_manage)
        const baseCode=`${sysNo}${stepNo}0`;
        if(curFile===href.toLowerCase()||curFile.startsWith(baseCode+'_')||curFile.startsWith(baseCode+'.')){
          gBtn.classList.add('active-step');
          parent.classList.add('open','current-sys');
          submenu.classList.add('open');
        }
        gBtn.addEventListener('click',e=>{
          e.stopPropagation();
          document.querySelectorAll('.nav-group2.open').forEach(x=>{x.classList.remove('open');if(x.nextElementSibling)x.nextElementSibling.classList.remove('open');});
          document.querySelectorAll('.nav-group2.active-step,.nav-leaf.active').forEach(x=>x.classList.remove('active-step','active'));
          gBtn.classList.add('active-step');
          window.location.href=href;
        });
        submenu.appendChild(gBtn);
        return;
      }

      // STEP หลายหน้า → กางได้
      gBtn.innerHTML=`<span class="g-cn">${grp.g}</span>
        <svg class="g-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>`;
      const gWrap=document.createElement('div');
      gWrap.className='subsub';
      let hasActiveLeaf=false;
      gWrap.innerHTML=grp.items.map((it,ii)=>{
        const href=`${sysNo}${stepNo}${ii+1}.html`;
        const active=(ACTIVE&&it===ACTIVE)?' active':'';
        if(active)hasActiveLeaf=true;
        return `<a class="nav-leaf${active}" href="${href}"><span class="bullet"></span><span class="cn">${it}</span></a>`;
      }).join('');
      gBtn.addEventListener('click',e=>{
        e.stopPropagation();
        const open=gBtn.classList.contains('open');
        submenu.querySelectorAll('.nav-group2.open').forEach(x=>{x.classList.remove('open');if(x.nextElementSibling)x.nextElementSibling.classList.remove('open');});
        if(!open){gBtn.classList.add('open');gWrap.classList.add('open');}
      });
      submenu.appendChild(gBtn);submenu.appendChild(gWrap);
      // เปิด group + parent อัตโนมัติ ถ้ามี leaf ที่ active อยู่ใน group นี้ (ไม่ต้อง hardcode ต่อหน้า)
      if(hasActiveLeaf){
        gBtn.classList.add('open');gWrap.classList.add('open');
        parent.classList.add('open','current-sys');submenu.classList.add('open');
      }
    });

    parent.addEventListener('click',()=>{
      const app=document.getElementById('app');
      // ถ้าเมนูหดอยู่ (desktop) → ขยายเมนูกลับก่อน แล้วเปิดระบบนี้
      if(app&&app.classList.contains('collapsed')){
        app.classList.remove('collapsed');
        document.querySelectorAll('.nav-parent.open').forEach(p=>{p.classList.remove('open');if(p.nextElementSibling)p.nextElementSibling.classList.remove('open');});
        parent.classList.add('open');submenu.classList.add('open');
        return;
      }
      const isOpen=parent.classList.contains('open');
      document.querySelectorAll('.nav-parent.open').forEach(p=>{p.classList.remove('open');p.nextElementSibling.classList.remove('open');});
      if(!isOpen){parent.classList.add('open');submenu.classList.add('open');}
    });
    wrap.appendChild(parent);wrap.appendChild(submenu);
  });

  // หน้าแดชบอร์ด (main.html หรือตั้ง window.IS_DASHBOARD) → หุบเมนูระบบทั้งหมด ไม่เปิด default
  const isDashboard = window.IS_DASHBOARD===true || curFile==='main.html' || curFile==='' ;
  // ถ้าไม่ใช่แดชบอร์ด และไม่มีหน้าไหน active → เปิดระบบแรกเป็นค่าเริ่มต้น
  if(!isDashboard && !document.querySelector('.nav-parent.current-sys')){
    const fp=wrap.querySelector('.nav-parent');
    if(fp){fp.classList.add('open');fp.nextElementSibling.classList.add('open');}
  }

  /* ---------- Toggle logic (responsive) ---------- */
  const app=document.getElementById('app');
  const backdrop=document.getElementById('backdrop');
  const MOBILE=()=>window.innerWidth<=980;
  const mt=document.getElementById('menuToggle');
  if(mt)mt.addEventListener('click',()=>{
    if(MOBILE()){app.classList.toggle('mobile-open');}
    else{app.classList.toggle('collapsed');}
  });
  if(backdrop)backdrop.addEventListener('click',()=>app.classList.remove('mobile-open'));
  window.addEventListener('resize',()=>{if(!MOBILE())app.classList.remove('mobile-open');});

  /* ---------- Breadcrumb: ทำให้ "หน้าแรก" / ชื่อระบบ / ชื่อ STEP คลิกได้ ---------- */
  (function(){
    const crumb=document.querySelector('.crumb');
    if(!crumb) return;
    // สร้าง map: ชื่อระบบ → href หน้าแรกของระบบ, ชื่อ STEP → href หน้าแรกของ STEP
    const sysHref={}, stepHref={};
    systems.forEach(s=>{
      const g0=s.groups[0];
      if(g0){
        const sm=g0.g.match(/STEP\s+(\d+)/);const sn=sm?String(sm[1]).padStart(2,'0'):'01';
        sysHref[s.name]= g0.items.length===1 ? `${s.n}${sn}0.html` : `${s.n}${sn}1.html`;
      }
      s.groups.forEach(grp=>{
        const m=grp.g.match(/STEP\s+(\d+)/);const sn=m?String(m[1]).padStart(2,'0'):'00';
        stepHref[grp.g]= grp.items.length===1 ? `${s.n}${sn}0.html` : `${s.n}${sn}1.html`;
      });
    });
    // แตก breadcrumb เป็นส่วนๆ ด้วย › แล้วสร้างลิงก์
    const html=crumb.innerHTML;
    const parts=html.split('›');
    const out=parts.map((part,idx)=>{
      const isLast=idx===parts.length-1;
      const txt=part.trim();
      if(isLast) return part; // ตัวสุดท้าย (หน้าปัจจุบัน) ไม่ทำลิงก์ คงเดิม (อาจเป็น <b>)
      const plain=txt.replace(/<[^>]+>/g,'').trim(); // ตัด tag
      let href=null;
      if(plain==='หน้าแรก') href='main.html';
      else if(sysHref[plain]) href=sysHref[plain];
      else { // เทียบ STEP (ชื่อใน crumb อาจตัด "STEP N " ออกบางส่วน) — จับด้วย match บางส่วน
        for(const k in stepHref){ if(plain && (k===plain || k.indexOf(plain)===0 || plain.indexOf(k)===0)){href=stepHref[k];break;} }
      }
      if(href) return part.replace(plain, `<a href="${href}">${plain}</a>`);
      return part;
    });
    crumb.innerHTML=out.join('›');
  })();
})();
