export interface LankaQRParams {
  merchantId: string;
  bankCode: string;
  terminalId: string;
  merchantName: string;
  merchantCity: string;
  amount: string;
  mcc?: string;
  currencyCode?: string;
  countryCode?: string;
  referenceNumber?: string;
}

function buildTLV(tag: string, value: string): string {
  const length = value.length.toString().padStart(2, '0');
  return `${tag}${length}${value}`;
}

function crc16Kermit(data: string): number {
  let crc = 0xFFFF;
  const buffer = new TextEncoder().encode(data);

  for (const byte of buffer) {
    crc = ((crc >>> 8) | (crc << 8)) & 0xFFFF;
    crc ^= byte;
    crc ^= (crc & 0xFF) >> 4;
    crc ^= (crc << 12) & 0xFFFF;
    crc ^= (crc & 0xFF) << 5;
  }
  crc &= 0xFFFF;

  return crc;
}

export function generateLankaQRPayload(params: LankaQRParams): string {
  const {
    merchantId,
    bankCode,
    terminalId,
    merchantName,
    merchantCity,
    amount,
    mcc = '5999',
    currencyCode = '144',
    countryCode = 'LK',
    referenceNumber,
  } = params;

  const payloadParts: string[] = [];

  payloadParts.push(buildTLV('00', '01'));
  payloadParts.push(buildTLV('01', '12'));
  payloadParts.push(buildTLV('02', '4225800049969011'));

  const guid = '0028';
  const merchantInfoValue = `${guid}${bankCode}${merchantId}${terminalId}`;
  payloadParts.push(buildTLV('26', merchantInfoValue));

  payloadParts.push(buildTLV('52', mcc));
  payloadParts.push(buildTLV('53', currencyCode));

  const formattedAmount = parseFloat(amount).toFixed(2);
  payloadParts.push(buildTLV('54', formattedAmount));

  payloadParts.push(buildTLV('58', countryCode));

  const truncatedMerchantName = merchantName.substring(0, 25);
  payloadParts.push(buildTLV('59', truncatedMerchantName));

  const truncatedMerchantCity = merchantCity.substring(0, 15);
  payloadParts.push(buildTLV('60', truncatedMerchantCity));

  if (referenceNumber) {
    const merchantRef = buildTLV('05', referenceNumber);
    const customerRef = buildTLV('06', referenceNumber);
    const additionalDataValue = `${merchantRef}${customerRef}`;
    payloadParts.push(buildTLV('62', additionalDataValue));
  }

  const payloadWithoutCRC = payloadParts.join('');
  const crc = crc16Kermit(payloadWithoutCRC + '6304');
  const crcHex = crc.toString(16).toUpperCase().padStart(4, '0');

  payloadParts.push(buildTLV('63', crcHex));

  return payloadParts.join('');
}

export function generateReferenceNumber(merchantId: string): string {
  const now = new Date();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const dateStr = `${month}${day}`;
  
  const merchantSuffix = merchantId.slice(-7);
  
  return `${dateStr}${merchantSuffix}`;
}
