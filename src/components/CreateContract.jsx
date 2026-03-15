import { useState } from 'react';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import ContractPDF from '../components/ContractPDF';

function MovieContract() {
  const [step, setStep] = useState(1);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    customerName: '',
    addressNo: '',   
    moo: '',         
    village: '',     
    subDistrict: '', 
    district: '',    
    province: '',    
    phone: '',
    location: '',           
    locSubDistrict: '',     
    locDistrict: '',        
    locProvince: '',        
    screeningDate: '',
    nights: 1,
    startTime: '',          
    endTime: '',            
    movies: ['', '', '', '', '', ''],
    totalPrice: 0,
    deposit: 0,
  });

  const handleMovieChange = (index, value) => {
    const newMovies = [...formData.movies];
    newMovies[index] = value;
    setFormData({ ...formData, movies: newMovies });
  };

  const balance = formData.totalPrice - formData.deposit;

  const handleSaveToDatabase = async () => {
    setIsSaving(true);
    setTimeout(() => {
      alert('✅ บันทึกข้อมูลสัญญาลงระบบเรียบร้อยแล้ว!');
      setIsSaving(false);
    }, 1000);
  };

  // 🍎 Apple-style Reusable Classes
  // เน้นพื้นหลังขาว ขอบเทาอ่อนๆ โฟกัสเป็นสีฟ้า/แดงอ่อน และมุมโค้งมนแบบ Squircle
  const appleInput = "w-full bg-white border border-[#d2d2d7] p-3.5 rounded-2xl text-[#1d1d1f] text-[15px] font-medium outline-none transition-all duration-300 focus:border-[#ff3b30] focus:ring-4 focus:ring-[#ff3b30]/10 placeholder:text-[#86868b] hover:border-[#a1a1a6] shadow-sm";
  const appleLabel = "block text-[12px] font-bold text-[#86868b] mb-1.5 ml-1 tracking-wide uppercase";
  const appleCard = "p-6 md:p-8 bg-white rounded-[2rem] border border-[#ffffff] shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-shadow duration-500";

  return (
    // Background แบบเว็บ Apple (สีเทาอ่อน #f5f5f7)
    <div className="min-h-screen bg-[#f5f5f7] font-sans selection:bg-red-200 selection:text-red-900 pb-12">
      
      {/* 🍏 Header (Mac Style - Translucent Blur) */}
      <div className="sticky top-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-[#e5e5ea] px-6 py-4 flex justify-between items-center shadow-sm transition-all duration-300">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#ff3b30] to-[#ff2d55] rounded-xl flex items-center justify-center shadow-md shadow-red-500/20">
            <span className="text-white text-xl font-bold">M</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#1d1d1f] tracking-tight">Max Film ERP</h1>
            <p className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wider">Contract Generator</p>
          </div>
        </div>
        <div>
           <span className="bg-[#f2f2f7] text-[#1d1d1f] px-4 py-1.5 rounded-full text-xs font-bold border border-[#e5e5ea]">
            Step {step} of 2
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-8 px-4">
        
        {step === 1 && (
          <div className="space-y-6">
            
            {/* Title Section */}
            <div className="text-center mb-10 animate-slide-up">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1d1d1f] tracking-tight mb-3">
                ออกสัญญาว่าจ้าง แม็ก ฟิล์ม
              </h2>
              <p className="text-lg text-[#86868b] font-medium">
                กรอกข้อมูลผู้ว่าจ้างและรายละเอียดการฉาย
              </p>
            </div>
            
            {/* โซนที่ 1: ข้อมูลลูกค้า */}
            <div className={`${appleCard} animate-slide-up delay-100`}>
              <h3 className="text-xl font-bold text-[#1d1d1f] mb-6 flex items-center">
                <span className="text-2xl mr-2">👤</span> ข้อมูลทั่วไป
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                <div>
                  <label className={appleLabel}>ชื่อ-นามสกุล ผู้ว่าจ้าง</label>
                  <input type="text" className={appleInput} placeholder="เช่น นายสมชาย ใจดี"
                    value={formData.customerName} onChange={e => setFormData({...formData, customerName: e.target.value})} />
                </div>
                <div>
                  <label className={appleLabel}>เบอร์โทรศัพท์ติดต่อ</label>
                  <input type="tel" className={appleInput} placeholder="08x-xxxxxxx"
                    value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>

              <div className="border-t border-[#e5e5ea] pt-6 mt-6">
                <label className="block text-sm font-bold text-[#1d1d1f] mb-4">ที่อยู่ตามบัตรประชาชน</label>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  <div className="col-span-1">
                    <label className={appleLabel}>บ้านเลขที่</label>
                    <input type="text" className={appleInput} value={formData.addressNo} onChange={e => setFormData({...formData, addressNo: e.target.value})} />
                  </div>
                  <div className="col-span-1">
                    <label className={appleLabel}>หมู่ที่</label>
                    <input type="text" className={appleInput} value={formData.moo} onChange={e => setFormData({...formData, moo: e.target.value})} />
                  </div>
                  <div className="col-span-2">
                    <label className={appleLabel}>ชื่อหมู่บ้าน</label>
                    <input type="text" className={appleInput} value={formData.village} onChange={e => setFormData({...formData, village: e.target.value})} />
                  </div>
                  <div className="col-span-2">
                    <label className={appleLabel}>ตำบล</label>
                    <input type="text" className={appleInput} value={formData.subDistrict} onChange={e => setFormData({...formData, subDistrict: e.target.value})} />
                  </div>
                  <div className="col-span-3">
                    <label className={appleLabel}>อำเภอ</label>
                    <input type="text" className={appleInput} value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})} />
                  </div>
                  <div className="col-span-3">
                    <label className={appleLabel}>จังหวัด</label>
                    <input type="text" className={appleInput} value={formData.province} onChange={e => setFormData({...formData, province: e.target.value})} />
                  </div>
                </div>
              </div>
            </div>

            {/* โซนที่ 2: สถานที่และเวลา */}
            <div className={`${appleCard} animate-slide-up delay-200`}>
              <h3 className="text-xl font-bold text-[#1d1d1f] mb-6 flex items-center">
                <span className="text-2xl mr-2">📍</span> สถานที่และเวลาฉาย
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className={appleLabel}>สถานที่ทำการฉาย (ระบุให้ชัดเจน)</label>
                  <input type="text" className={appleInput} value={formData.location} placeholder="เช่น วัดป่าโคกไม้งาม..." onChange={e => setFormData({...formData, location: e.target.value})} />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className={appleLabel}>ตำบล</label>
                    <input type="text" className={appleInput} value={formData.locSubDistrict} onChange={e => setFormData({...formData, locSubDistrict: e.target.value})} />
                  </div>
                  <div>
                    <label className={appleLabel}>อำเภอ</label>
                    <input type="text" className={appleInput} value={formData.locDistrict} onChange={e => setFormData({...formData, locDistrict: e.target.value})} />
                  </div>
                  <div>
                    <label className={appleLabel}>จังหวัด</label>
                    <input type="text" className={appleInput} value={formData.locProvince} onChange={e => setFormData({...formData, locProvince: e.target.value})} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  <div className="col-span-2 md:col-span-1">
                    <label className={appleLabel}>วันที่เริ่มฉาย</label>
                    <input type="date" className={appleInput} value={formData.screeningDate} onChange={e => setFormData({...formData, screeningDate: e.target.value})} />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                  <label className={appleLabel}>จำนวนคืน</label>
                  <div className="relative">
                    <input type="number" min="1" className={`${appleInput} pr-12 text-center`} value={formData.nights} onChange={e => setFormData({...formData, nights: Number(e.target.value)})} />
                    <span className="absolute right-4 top-3.5 text-[#86868b] font-bold">คืน</span>
                  </div>
                </div>
                <div>
                  <label className={appleLabel}>เริ่มฉายเวลา</label>
                  <input type="time" className={`${appleInput} text-center`} value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} />
                </div>
                <div>
                  <label className={appleLabel}>เลิกฉายเวลา</label>
                  <input type="time" className={`${appleInput} text-center`} value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} />
                </div>
              </div>
            </div>

            {/* โซนที่ 3: รายการหนัง */}
            <div className={`${appleCard} animate-slide-up delay-300`}>
              <h3 className="text-xl font-bold text-[#1d1d1f] mb-6 flex items-center">
                <span className="text-2xl mr-2">🎞️</span> รายชื่อภาพยนตร์
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.movies.map((movie, index) => (
                  <div key={index} className="flex items-center bg-[#f5f5f7] rounded-2xl border border-transparent focus-within:border-[#ff3b30] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#ff3b30]/10 transition-all duration-300">
                    <span className="pl-4 pr-2 py-3.5 font-bold text-[#86868b]">{index + 1}.</span>
                    <input type="text" placeholder={`ชื่อภาพยนตร์เรื่องที่ ${index + 1}`} 
                      className="w-full p-3.5 bg-transparent outline-none text-[#1d1d1f] font-medium"
                      value={movie}
                      onChange={e => handleMovieChange(index, e.target.value)} />
                  </div>
                ))}
              </div>
            </div>
            
            {/* โซนที่ 4: การเงิน (Dark Mode Premium Card) */}
            <div className="bg-[#1d1d1f] text-white p-8 md:p-10 rounded-[2.5rem] mt-10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] animate-slide-up delay-400">
              <h3 className="text-xl font-bold mb-8 flex items-center text-white">
                 <span className="bg-[#333336] p-2.5 rounded-xl mr-3">💰</span> สรุปค่าใช้จ่าย
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-[13px] font-semibold text-[#86868b] mb-2 uppercase tracking-wide">ราคาจ้างรวม (บาท)</label>
                  <input type="number" className="w-full bg-[#333336] border border-[#424245] p-4 rounded-2xl text-2xl font-bold focus:border-[#0a84ff] outline-none transition-all text-white placeholder:text-[#86868b]" 
                    placeholder="0" value={formData.totalPrice || ''} onChange={e => setFormData({...formData, totalPrice: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-[13px] font-semibold text-[#86868b] mb-2 uppercase tracking-wide">รับเงินมัดจำแล้ว (บาท)</label>
                  <input type="number" className="w-full bg-[#333336] border border-[#424245] p-4 rounded-2xl text-2xl font-bold text-[#32d74b] focus:border-[#32d74b] outline-none transition-all placeholder:text-[#86868b]" 
                    placeholder="0" value={formData.deposit || ''} onChange={e => setFormData({...formData, deposit: Number(e.target.value)})} />
                </div>
                <div className="flex flex-col justify-end">
                  <label className="block text-[13px] font-semibold text-[#ff453a] mb-2 uppercase tracking-wide">คงเหลือเก็บหน้างาน (บาท)</label>
                  <div className="w-full bg-[#3a1d1e] border border-[#ff453a]/30 p-4 rounded-2xl text-3xl font-bold text-[#ff453a] text-center">
                    {balance.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* ปุ่ม Action */}
      <div className="pt-12 pb-10 flex justify-center animate-slide-up delay-500">
  <button 
    onClick={() => setStep(2)}
    className="w-full md:w-full bg-[#0071e3] text-white font-bold py-5 rounded-2xl transition-all duration-300 shadow-[0_10px_25px_rgba(0,113,227,0.2)] hover:bg-[#0077ed] hover:shadow-[0_15px_35px_rgba(0,113,227,0.3)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] text-[20px] flex justify-center items-center group relative overflow-hidden"
  >
    {/* แสงเงาบางๆ ด้านบนให้ดูมีมิติแบบปุ่มกดจริง */}
    <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-100"></div>
    
    <span className="relative z-10 flex items-center tracking-tight">
      ตรวจสอบและดูใบสัญญา
      <svg className="w-6 h-6 ml-2.5 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
      </svg>
    </span>

    {/* Light Shine Effect เวลาเอาเมาส์วาง */}
    <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/10 opacity-0 group-hover:opacity-100 group-hover:animate-shine" />
  </button>
</div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in flex flex-col h-[85vh] mt-4">
            
            {/* Toolbar แบบ Mac */}
            <div className="bg-white/80 backdrop-blur-2xl p-4 rounded-2xl border border-[#e5e5ea] flex flex-col md:flex-row justify-between items-center gap-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] mb-6">
              <button 
                onClick={() => setStep(1)}
                className="text-[#1d1d1f] font-bold px-5 py-2.5 rounded-full hover:bg-[#f2f2f7] transition-all flex items-center bg-white border border-[#d2d2d7] shadow-sm active:scale-95"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                แก้ไขข้อมูล
              </button>
              
              <div className="flex gap-3 w-full md:w-auto">
                <button 
                  onClick={handleSaveToDatabase}
                  disabled={isSaving}
                  className={`flex-1 md:flex-none flex justify-center items-center ${isSaving ? 'bg-[#d2d2d7] text-[#86868b]' : 'bg-[#e5e5ea] hover:bg-[#d2d2d7] text-[#1d1d1f]'} font-bold px-6 py-2.5 rounded-full transition-all active:scale-95`}
                >
                  {isSaving ? 'Saving...' : 'บันทึกประวัติ'}
                </button>

                <PDFDownloadLink 
                  document={<ContractPDF data={formData} />} 
                  fileName={`สัญญาจ้างหนัง_${formData.customerName || 'ไม่ระบุ'}.pdf`}
                  className="flex-1 md:flex-none flex justify-center items-center bg-[#0071e3] hover:bg-[#0077ed] text-white font-bold px-7 py-2.5 rounded-full transition-all shadow-[0_4px_14px_0_rgba(0,113,227,0.39)] hover:shadow-[0_6px_20px_rgba(0,113,227,0.23)] active:scale-95"
                >
                  {({ loading }) => (loading ? 'เตรียมไฟล์...' : 'ดาวน์โหลด PDF')}
                </PDFDownloadLink>
              </div>
            </div>

            {/* Preview Area (หน้ากระดาษ PDF) */}
            <div className="flex-1 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-[#e5e5ea] bg-white animate-slide-up delay-100">
              <PDFViewer width="100%" height="100%" className="border-0">
                <ContractPDF data={formData} />
              </PDFViewer>
            </div>
          </div>
        )}

      </div>

      {/* 🔮 CSS Animations แบบ Apple (Smooth & Fluid) */}
      <style jsx global>{`
        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(30px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-slide-up {
          animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        
        /* ซ่อนลูกศรขึ้นลงในช่อง input type="number" */
        input[type='number']::-webkit-inner-spin-button,
        input[type='number']::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
      `}</style>
    </div>
  );
}

export default MovieContract;