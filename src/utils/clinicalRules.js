export const ANC_DANGER_SIGNS = {
  headacheVision: {
    code: 'HDV',
    labelEn: 'Severe headache / blurred vision',
    labelHi: 'तेज सिरदर्द / धुंधला दिखाई देना',
    firstAidEn: 'Keep mother calm in a quiet, dim space on her left side; monitor for convulsions.',
    firstAidHi: 'माता को शांत, कम रोशनी वाली जगह में बाईं करवट लिटाएं; झटकों पर नजर रखें।',
  },
  vaginalBleeding: {
    code: 'BLD',
    labelEn: 'Vaginal bleeding',
    labelHi: 'योनि से रक्तस्राव',
    firstAidEn: 'Do NOT perform any internal exam. Keep mother lying flat with legs slightly raised and rush to FRU.',
    firstAidHi: 'कोई आंतरिक जांच न करें। माता को पैर हल्के ऊपर रखकर लिटाएं और तुरंत FRU ले जाएं।',
  },
  bodySwelling: {
    code: 'EDEMA',
    labelEn: 'Facial / body swelling',
    labelHi: 'चेहरे / शरीर पर सूजन',
    firstAidEn: 'Place mother in left-lateral position and watch for headache, vision changes, or fits.',
    firstAidHi: 'माता को बाईं करवट लिटाएं और सिरदर्द या धुंधला दिखने पर तुरंत ध्यान दें।',
  },
  reducedFetalMovement: {
    code: 'RFM',
    labelEn: 'Reduced fetal movement',
    labelHi: 'बच्चे की हरकत कम होना',
    firstAidEn: 'Turn mother to left-lateral position and transport promptly for fetal heart monitoring.',
    firstAidHi: 'माता को बाईं करवट लिटाएं और भ्रूण की धड़कन जांच हेतु तुरंत अस्पताल ले जाएं।',
  },
  convulsions: {
    code: 'CONV',
    labelEn: 'Convulsions / fits',
    labelHi: 'झटके / दौरे आना',
    firstAidEn: 'Turn onto left-lateral recovery position, keep airway clear, and give NOTHING by mouth.',
    firstAidHi: 'माता को बाईं करवट (रिकवरी पोजिशन) में लिटाएं, सांस का रास्ता साफ रखें और मुंह से कुछ भी न दें।',
  },
};

export const HBNC_DANGER_SIGNS = {
  poorFeeding: {
    code: 'FEED',
    labelEn: 'Not able to feed / weak suck',
    labelHi: 'दूध न पी पाना / कमजोर चूसना',
    firstAidEn: 'Keep baby warm skin-to-skin; if alert, offer expressed breastmilk gently with clean spoon/paladai.',
    firstAidHi: 'शिशु को त्वचा से सटाकर गर्म रखें; यदि होश में है तो साफ चम्मच/पलाडाई से मां का दूध पिलाएं।',
  },
  fastBreathing: {
    code: 'RESP',
    labelEn: 'Fast or difficult breathing',
    labelHi: 'तेज या मुश्किल से सांस लेना',
    firstAidEn: 'Keep airway clear, avoid tight wrapping around chest, maintain warmth and rush to SNCU.',
    firstAidHi: 'सांस का रास्ता साफ रखें, सीने पर कपड़ा कसकर न बांधें और तुरंत SNCU ले जाएं।',
  },
  yellowPalms: {
    code: 'JAUND',
    labelEn: 'Yellow palms / soles',
    labelHi: 'पीली हथेलियाँ / तलवे (पीलिया)',
    firstAidEn: 'Continue warmth and urgent SNCU referral for bilirubin check and phototherapy.',
    firstAidHi: 'शिशु को गर्म रखें और बिलीरुबिन जांच व फोटोथेरेपी हेतु तुरंत SNCU भेजें।',
  },
  weakCry: {
    code: 'LETH',
    labelEn: 'Weak cry / limp body',
    labelHi: 'कमजोर रोना / शरीर ढीला पड़ना',
    firstAidEn: 'Initiate immediate Kangaroo Mother Care (skin-to-skin) and urgent 108 ambulance transfer.',
    firstAidHi: 'तुरंत कंगारू मदर केयर (त्वचा से त्वचा स्पर्श) शुरू करें और 108 एम्बुलेंस से भेजें।',
  },
};

export function evaluateRisk({ visitType, vitals, dangerSigns, rchId = 'RCH-0000' }) {
  const triggers = [];
  const firstAidEn = new Set();
  const firstAidHi = new Set();
  const smsCodes = [];
  let severityLabelEn = 'Routine';
  let severityLabelHi = 'सामान्य';
  let isSevere = false;

  if (visitType === 'ANC') {
    const hb = parseFloat(vitals.hb);
    const sys = parseFloat(vitals.systolic);
    const dia = parseFloat(vitals.diastolic);
    const age = parseFloat(vitals.age);

    if (!Number.isNaN(sys) && !Number.isNaN(dia)) {
      if (sys >= 160 || dia >= 110) {
        isSevere = true;
        severityLabelEn = 'Severe Pre-eclampsia';
        severityLabelHi = 'गंभीर प्री-एक्लेम्पसिया';
        triggers.push({
          code: 'SEVERE_BP',
          labelEn: `Severe Pre-eclampsia (BP ${sys}/${dia} mmHg ≥ 160/110)`,
          labelHi: `गंभीर प्री-एक्लेम्पसिया (BP ${sys}/${dia} mmHg ≥ 160/110)`,
        });
        smsCodes.push(`BP${Math.round(sys)}/${Math.round(dia)}`);
        firstAidEn.add('Keep mother in left-lateral position in a calm space; prepare for MgSO4 at District Hospital FRU.');
        firstAidHi.add('माता को शांत जगह में बाईं करवट लिटाएं; जिला अस्पताल FRU में MgSO4 उपचार हेतु तैयार रहें।');
      } else if (sys >= 140 || dia >= 90) {
        triggers.push({
          code: 'HIGH_BP',
          labelEn: `Hypertension / Pre-eclampsia Risk (BP ${sys}/${dia} mmHg ≥ 140/90)`,
          labelHi: `उच्च रक्तचाप जोखिम (BP ${sys}/${dia} mmHg ≥ 140/90)`,
        });
        smsCodes.push(`BP${Math.round(sys)}/${Math.round(dia)}`);
      }
    }

    if (!Number.isNaN(hb) && hb < 7) {
      isSevere = true;
      if (severityLabelEn === 'Routine') {
        severityLabelEn = 'Severe Anemia';
        severityLabelHi = 'गंभीर एनीमिया (खून की कमी)';
      }
      triggers.push({
        code: 'SEVERE_ANEMIA',
        labelEn: `Severe Anemia (Hb ${hb.toFixed(1)} g/dL < 7.0)`,
        labelHi: `गंभीर एनीमिया (Hb ${hb.toFixed(1)} g/dL < 7.0)`,
      });
      smsCodes.push(`HB${hb.toFixed(1)}`);
    }

    if (!Number.isNaN(age) && (age < 20 || age > 35)) {
      triggers.push({
        code: 'HIGH_RISK_AGE',
        labelEn: `High-Risk Maternal Age (${age} yrs; <20 or >35)`,
        labelHi: `उच्च जोखिम मातृ आयु (${age} वर्ष; <20 या >35)`,
      });
      smsCodes.push(`AGE${Math.round(age)}`);
    }

    Object.entries(ANC_DANGER_SIGNS).forEach(([key, item]) => {
      if (dangerSigns?.[key]) {
        isSevere = true;
        triggers.push({
          code: item.code,
          labelEn: `Danger Sign: ${item.labelEn}`,
          labelHi: `खतरे का लक्षण: ${item.labelHi}`,
        });
        smsCodes.push(item.code);
        firstAidEn.add(item.firstAidEn);
        firstAidHi.add(item.firstAidHi);
      }
    });

    if (triggers.length > 0 && severityLabelEn === 'Routine') {
      severityLabelEn = 'High-Risk Pregnancy';
      severityLabelHi = 'उच्च जोखिम गर्भावस्था';
    }
  } else {
    const wt = parseFloat(vitals.birthWeight);
    const temp = parseFloat(vitals.temperature);

    if (!Number.isNaN(wt)) {
      if (wt < 1.8) {
        isSevere = true;
        severityLabelEn = 'Immediate SNCU Referral';
        severityLabelHi = 'तत्काल SNCU रेफरल';
        triggers.push({
          code: 'SNCU_WT',
          labelEn: `Very Low Birth Weight (${wt.toFixed(2)} kg < 1.8 kg) — Immediate SNCU Referral`,
          labelHi: `अत्यधिक कम वजन (${wt.toFixed(2)} kg < 1.8 kg) — तत्काल SNCU रेफरल`,
        });
        smsCodes.push(`WT${wt.toFixed(1)}KG`);
      } else if (wt < 2.5) {
        severityLabelEn = 'LBW Protocol';
        severityLabelHi = 'कम वजन (LBW प्रोटोकॉल)';
        triggers.push({
          code: 'LBW_WT',
          labelEn: `Low Birth Weight (${wt.toFixed(2)} kg < 2.5 kg) — LBW Protocol`,
          labelHi: `कम जन्म वजन (${wt.toFixed(2)} kg < 2.5 kg) — LBW प्रोटोकॉल`,
        });
        smsCodes.push(`WT${wt.toFixed(1)}KG`);
      }
    }

    if (!Number.isNaN(temp) && temp < 97) {
      isSevere = true;
      if (severityLabelEn === 'Routine') {
        severityLabelEn = 'Hypothermia Risk';
        severityLabelHi = 'हाइपोथर्मिया (शरीर ठंडा पड़ना)';
      }
      triggers.push({
        code: 'HYPOTHERMIA',
        labelEn: `Hypothermia (Temp ${temp.toFixed(1)}°F < 97.0°F)`,
        labelHi: `हाइपोथर्मिया (तापमान ${temp.toFixed(1)}°F < 97.0°F)`,
      });
      smsCodes.push(`TMP${temp.toFixed(1)}F`);
    }

    Object.entries(HBNC_DANGER_SIGNS).forEach(([key, item]) => {
      if (dangerSigns?.[key]) {
        isSevere = true;
        triggers.push({
          code: item.code,
          labelEn: `Newborn Danger Sign: ${item.labelEn}`,
          labelHi: `नवजात खतरे का लक्षण: ${item.labelHi}`,
        });
        smsCodes.push(item.code);
        firstAidEn.add(item.firstAidEn);
        firstAidHi.add(item.firstAidHi);
      }
    });
  }

  const riskLevel = triggers.length > 0 ? 'HIGH_RISK' : 'ROUTINE';
  const cleanId = String(rchId || 'RCH0000').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const payload = smsCodes.length > 0 ? smsCodes.join(',') : 'ROUTINE';

  return {
    riskLevel,
    isSevere,
    severityLabelEn,
    severityLabelHi,
    triggers,
    firstAidEn: Array.from(firstAidEn),
    firstAidHi: Array.from(firstAidHi),
    compressedSmsPacket: `ASET|${cleanId}|${riskLevel === 'HIGH_RISK' ? 'HRP' : 'OK'}:${payload}|DEST:DH-FRU|AMB:108`,
  };
}
