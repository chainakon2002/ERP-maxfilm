import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

Font.register({
  family: 'Sarabun',
  src: 'https://raw.githubusercontent.com/google/fonts/main/ofl/sarabun/Sarabun-Regular.ttf'
});

const styles = StyleSheet.create({
  page: { 
    paddingTop: 40, paddingBottom: 40, paddingLeft: 50, paddingRight: 50, 
    fontFamily: 'Sarabun', 
    fontSize: 11, 
    lineHeight: 1.6 
  },
  header: { textAlign: 'center', marginBottom: 15 },
  title: { fontSize: 16, color: '#b91c1c', fontWeight: 'bold', marginBottom: 8 },
  subTitle: { fontSize: 11, color: '#000', fontWeight: 'bold' },
  row: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 10, flexWrap: 'wrap' },
  text: { color: '#000', flexShrink: 0 }, 
  dottedLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#666',
    borderBottomStyle: 'dotted',
    marginHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: -2,
    minWidth: 20
  },
  valueText: { color: '#000', position: 'relative', top: 5 },
  movieContainer: { marginTop: 10, marginBottom: 10, paddingHorizontal: 30 },
  movieRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  movieCol: { width: '45%', flexDirection: 'row', alignItems: 'flex-end' },
  terms: { marginTop: 10, fontSize: 10, lineHeight: 1.6 },
  
  // ปรับพื้นที่ลายเซ็นให้กว้างขึ้น
  footer: { marginTop: 35, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10 },
  signBox: { width: 220, alignItems: 'center' },
});

// ตัวช่วยเติมช่องว่างป้องกันคำขาด
const Label = ({ children, style }) => (
  <Text style={[styles.text, style]}>{children}{'   '}</Text>
);

const DottedField = ({ text, width, flex }) => (
  <View style={[styles.dottedLine, width ? { width } : {}, flex ? { flex } : {}]}>
    <Text style={styles.valueText} numberOfLines={1}>{text ? text + '   ' : ' '}</Text>
  </View>
);

const ContractPDF = ({ data }) => {
  const balance = (data.totalPrice || 0) - (data.deposit || 0);
  const activeMovies = data.movies ? data.movies.filter(m => m.trim() !== '') : [];

  let day = '', month = '', year = '';
  if (data.screeningDate) {
    const d = new Date(data.screeningDate);
    const thaiMonths = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
    day = d.getDate();
    month = thaiMonths[d.getMonth()];
    year = d.getFullYear() + 543;
  }

  const toBahtText = (num) => num ? `( ${num.toLocaleString()} บาทถ้วน )` : '(................................................)';

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        <View style={styles.header}>
          <Text style={styles.title}>{'สัญญาว่าจ้างภาพยนตร์บริการแม็กฟิล์ม   '}</Text>
          <Text style={styles.subTitle}>{'68 หมู่ 13 บ.โคกไม้งาม ต.วาใหญ่ อ.อากาศอำนวย จ.สกลนคร โทร.064-073-0956,063-649-3123   '}</Text>
        </View>

        <View style={{ marginTop: 15 }}>
          <View style={styles.row}>
            <Label>ข้าพเจ้า</Label>
            <DottedField text={data.customerName} flex={1} />
            <Label>อยู่บ้านเลขที่</Label>
            <DottedField text={data.addressNo} width={100} />
          </View>

          <View style={styles.row}>
            <Label>หมู่ที่</Label>
            <DottedField text={data.moo} width={40} />
            <Label>บ้าน</Label>
            <DottedField text={data.village} flex={1} />
            <Label>ตำบล</Label>
            <DottedField text={data.subDistrict} flex={1} />
            <Label>อำเภอ</Label>
            <DottedField text={data.district} flex={1} />
          </View>

          <View style={styles.row}>
            <Label>จังหวัด</Label>
            <DottedField text={data.province} flex={1} />
            <Label>โทร</Label>
            <DottedField text={data.phone} width={180} />
          </View>

          <View style={[styles.row, { marginTop: 10 }]}>
            <Label>ได้ตกลงทำสัญญาว่าจ้าง บริการแม็กฟิล์ม ไปทำการฉายที่บ้าน</Label>
            <DottedField text={data.location} flex={1} />
          </View>

          <View style={styles.row}>
            <Label>ตำบล</Label>
            <DottedField text={data.locSubDistrict} flex={1} />
            <Label>อำเภอ</Label>
            <DottedField text={data.locDistrict} flex={1} />
            <Label>จังหวัด</Label>
            <DottedField text={data.locProvince} flex={1} />
          </View>

          <View style={styles.row}>
            <Label>มีกำหนด</Label>
            <DottedField text={data.nights ? String(data.nights) : ''} width={40} />
            <Label>คืน ในวันที่</Label>
            <DottedField text={String(day)} width={40} />
            <Label>เดือน</Label>
            <DottedField text={month} width={80} />
            <Label>พ.ศ.</Label>
            <DottedField text={String(year)} width={60} />
          </View>
        </View>

        <View style={{ alignItems: 'center', marginTop: 10 }}>
          <View style={styles.row}>
            <Label>ภาพยนตร์ที่ว่าจ้างไปฉายมี</Label>
            <DottedField text={activeMovies.length > 0 ? String(activeMovies.length) : ''} width={40} />
            <Label>เรื่อง</Label>
          </View>
        </View>

        <View style={styles.movieContainer}>
          {[0, 2, 4].map((i) => (
            <View style={styles.movieRow} key={i}>
              <View style={styles.movieCol}>
                <Label>{i + 1}.</Label>
                <DottedField text={data.movies?.[i]} flex={1} />
              </View>
              <View style={styles.movieCol}>
                <Label>{i + 2}.</Label>
                <DottedField text={data.movies?.[i + 1]} flex={1} />
              </View>
            </View>
          ))}
        </View>

        <View style={{ marginTop: 10 }}>
          <View style={styles.row}>
            <Label>ผู้ว่าจ้างได้ตกลงในราคา</Label>
            <DottedField text={data.totalPrice ? data.totalPrice.toLocaleString() : ''} width={100} />
            <Label>บาท</Label>
            <Label style={{ marginLeft: 5, color: '#000' }}>{toBahtText(data.totalPrice)}</Label>
          </View>
          
          <View style={styles.row}>
            <Label>ผู้ว่าจ้างได้วางเงินมัดจำไว้แล้ว</Label>
            <DottedField text={data.deposit ? data.deposit.toLocaleString() : ''} width={100} />
            <Label>บาท</Label>
            <Label style={{ marginLeft: 5, color: '#000' }}>{toBahtText(data.deposit)}</Label>
          </View>

          <View style={styles.row}>
            <Label>คงเหลือ</Label>
            <DottedField text={balance > 0 ? balance.toLocaleString() : ''} width={100} />
            <Label>บาท</Label>
            <Label style={{ marginLeft: 5, color: '#000' }}>{toBahtText(balance)}</Label>
          </View>
        </View>

        <View style={[styles.row, { justifyContent: 'center', marginTop: 15 }]}>
          <Label>เริ่มฉายเวลา</Label>
          <DottedField text={data.startTime} width={80} />
          <Label>น. ถึงเวลา</Label>
          <DottedField text={data.endTime} width={80} />
          <Label>น.</Label>
        </View>

        <View style={styles.terms}>
          <Text>{'1. ถ้าผู้ว่าจ้างต้องการให้ทำการฉายก่อนเวลาที่ตกลงกันไว้ การหยุดฉายต้องร่นเวลาเข้ามา   '}</Text>
          <Text>{'2. ถ้าผู้ว่าจ้างทำผิดสัญญา ผู้รับจ้างมีสิทธิ์เรียกร้องความเสียหาย และยึดเงินมัดจำได้   '}</Text>
          <Text>{'3. ตลอดเวลาที่หน่วยบริการฉายภาพยนตร์ ผู้ว่าจ้างหรือผู้จัดงานและคณะกรรมการต้องรับผิดชอบต่อทรัพย์สินบริการ   '}</Text>
          <Text>{'4. สัญญาที่ทำขึ้น 2 ฉบับให้ถือไว้คนละ 1 ฉบับมีข้อความตรงกัน   '}</Text>
        </View>

        {/* ========= แก้ไขส่วนลายเซ็นด้านล่าง =========
          ใช้จุด (....) สร้างเส้นขึ้นมาตรงๆ เพื่อให้ยาวเท่ากันและดูเป็นระเบียบ 
        */}
        <View style={styles.footer}>
          <View style={styles.signBox}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' }}>
              <Text style={{ color: '#000' }}>{'ลงชื่อผู้รับจ้าง'}</Text>
              <Text style={{ color: '#000', position: 'relative', top: 3, letterSpacing: 1 }}>{'........................................'}</Text>
            </View>
            <Text style={{ marginTop: 10 }}>{'(........................................................)   '}</Text>
          </View>
          
          <View style={styles.signBox}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' }}>
              <Text style={{ color: '#000' }}>{'ลงชื่อผู้ว่าจ้าง'}</Text>
              <Text style={{ color: '#000', position: 'relative', top: 3, letterSpacing: 1 }}>{'........................................'}</Text>
            </View>
            <Text style={{ marginTop: 10 }}>{'(........................................................)   '}</Text>
          </View>
        </View>

      </Page>
    </Document>
  );
};

export default ContractPDF;