export const MC5_FAKE_LOGS = [
  "> Đang khởi tạo công cụ cấp phép MITACO5 V2...",
  "> Đang tải module bảo vệ: armadillo.sys...",
  "> Đang đọc chuỗi Serial thiết bị: {SN}",
  "> Đang tính toán Base: SN * 2006...",
  "> Đang tạo Checksum từ chữ số cuối...",
  "> Đang hợp nhất mã cấp phép cuối cùng..."
];

function formatVb15(value) {
  const digits = BigInt(value).toString();
  if (digits.length <= 15) {
    return digits;
  }
  const kept = BigInt(digits.slice(0, 15)) + (digits[15] >= '5' ? 1n : 0n);
  return kept.toString().padEnd(digits.length, '0');
}

function generateMitaco5Key(rawSerial) {
  let numericStr = '';
  for (let char of rawSerial) {
    if (char >= '0' && char <= '9') numericStr += char;
  }
  const sn = parseInt(numericStr, 10);
  if (isNaN(sn)) {
    return { error: 'Serial phải là số' };
  }
  return { key: formatVb15((sn + 1978 + 1979) * 2006) };
}

export const MC5_MACHINE = {
  logs: MC5_FAKE_LOGS,
  calculate: generateMitaco5Key
};
