// Chạy: node kiem-tra/kiem-tra.js . Có lỗi thì GitHub không đăng, trang web giữ lịch cũ.
const fs=require('fs'),path=require('path'),{docLich}=require('../lich.js');
const {loi,le,nghi}=docLich(fs.readFileSync(path.join(__dirname,'../ngay-nghi.csv'),'utf8'));
if(loi.length){for(const l of loi)console.log('::error file=ngay-nghi.csv::'+l);process.exit(1)}
console.log(`Lịch hợp lệ: ${le.length} dòng ngày lễ, ${nghi.length} dòng club nghỉ.`);
