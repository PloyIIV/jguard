import Image from "next/image";
import Link from "next/link";

export function JcenterHero() {
  return (
    <section className="jcenter-hero">
      <div className="jcenter-hero-inner">
        <div className="jcenter-hero-copy">
          <h1><span>ศูนย์ปฏิบัติการ JCENTER</span><span>ระบบหลังบ้านส่วนกลางของบริษัทฯ</span></h1>
          <p>หัวใจสำคัญที่จะช่วยให้บริษัทส่วนกลางสามารถบริหารจัดการพนักงานที่อยู่หน้าหน่วยงานทุกหน่วยได้แบบ Real-Time ครบ จบในที่เดียว</p>
          <div><Link className="btn-p" href="/contact">ติดต่อสอบถาม <span aria-hidden="true">↗</span></Link></div>
        </div>
        <div className="jcenter-hero-visual">
          <Image src="/assets/dashboard-jcenter.webp" width={1920} height={1533} sizes="(max-width: 800px) 100vw, 560px" alt="หน้าจอแดชบอร์ดระบบ JCenter แสดงภาพรวมโครงการ ผู้ใช้งาน และรายงาน" preload />
        </div>
      </div>
    </section>
  );
}
