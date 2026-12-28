// Đọc ngay-nghi.csv. Dùng chung cho trang web và bước kiểm tra trước khi đăng.
(function(root){
const LOAI=['LE','CLUB_NGHI','LE_CLUB_NGHI','LICH_CHINH_THUC'];
function cot(line,sep){ // tách cột, hiểu dấu ngoặc kép
  const out=[];let s='',q=false;
  for(let i=0;i<line.length;i++){const c=line[i];
    if(q){if(c=='"'){if(line[i+1]=='"'){s+='"';i++}else q=false}else s+=c}
    else if(c=='"'&&!s.trim())  {q=true;s=''}
    else if(c==sep){out.push(s.trim());s=''}
    else s+=c}
  if(q)return null;
  out.push(s.trim());return out}
function ngay(s){
  const m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);if(!m||+m[3]<2000||+m[3]>=2100)return null;
  const d=new Date(Date.UTC(+m[3],m[2]-1,+m[1]));
  return d.getUTCDate()==+m[1]&&d.getUTCMonth()+1==+m[2]?d.getTime()/864e5:null}
function docLich(text){
  const loi=[],le=[],nghi=[],chinhThuc=[];
  const lines=text.replace(/^\uFEFF/,'').split(/\r?\n/);
  const sep=lines[0].includes(';')?';':',';
  if(lines[0].split(sep).map(x=>x.trim()).join()!='tu_ngay,den_ngay,ten,loai')loi.push('Dòng 1: phải giữ nguyên tiêu đề tu_ngay,den_ngay,ten,loai');
  lines.slice(1).forEach((l,i)=>{
    if(!l.replaceAll(sep,'').trim())return;
    const at=`Dòng ${i+2}: `,c=cot(l,sep);
    if(!c||c.length!=4)return loi.push(at+'phải có đúng 4 cột. Tên có dấu phẩy thì đặt trong ngoặc kép "..."');
    const a=ngay(c[0]),b=ngay(c[1]);
    if(a==null)return loi.push(at+`từ ngày "${c[0]}" không hợp lệ, cần dạng 05/01/2027`);
    if(b==null)return loi.push(at+`đến ngày "${c[1]}" không hợp lệ, cần dạng 05/01/2027`);
    if(b<a)return loi.push(at+'đến ngày đang trước từ ngày');
    if(b-a>60&&c[3]!='LICH_CHINH_THUC')return loi.push(at+'nghỉ dài hơn 60 ngày, hãy kiểm tra lại năm');
    if(!c[2]||/[<>&]/.test(c[2]))return loi.push(at+'tên ngày nghỉ trống hoặc chứa ký tự < > &');
    if(!LOAI.includes(c[3]))return loi.push(at+`loại "${c[3]}" không đúng, chỉ dùng ${LOAI.join(', ')}`);
    const r=[a,b,c[2]];
    if(c[3]=='LICH_CHINH_THUC')chinhThuc.push(r);
    if(c[3]=='LE'||c[3]=='LE_CLUB_NGHI')le.push(r);
    if(c[3]=='CLUB_NGHI'||c[3]=='LE_CLUB_NGHI')nghi.push(r)});
  if(chinhThuc.length!=1)loi.push('Cần đúng một dòng loại LICH_CHINH_THUC');
  if(!le.length)loi.push('Không có ngày lễ nào');
  const s=(x,y)=>x[0]-y[0];
  return{loi,le:le.sort(s),nghi:nghi.sort(s),chinhThuc:chinhThuc[0]}}
root.docLich=docLich;
if(typeof module!='undefined')module.exports={docLich};
})(typeof window=='undefined'?globalThis:window);
