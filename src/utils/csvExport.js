function escapeCsv(val) {
  const str = val == null ? '' : String(val);
  return /[",\r\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

export function exportRchCsv({ visits, referrals }) {
  const headers = [
    'Visit_ID', 'RCH_ID', 'Beneficiary_Name', 'Visit_Type', 'Stage',
    'Hemoglobin_g_dL', 'Systolic_BP_mmHg', 'Diastolic_BP_mmHg',
    'Maternal_Age_Yrs', 'Birth_Weight_kg', 'Temperature_F',
    'Risk_Category', 'Clinical_Severity', 'Triggers',
    'Referral_Status', 'Sync_Status', 'Timestamp_ISO'
  ];

  const refMap = new Map();
  referrals.forEach((r) => r.visitId && refMap.set(r.visitId, r));

  const rows = visits.map((v) => {
    const ref = refMap.get(v.id);
    const isAnc = v.visitType === 'ANC';
    const triggers = v.evaluation?.triggers?.map((t) => t.labelEn).join('; ') || 'None';
    return [
      v.id, v.rchId, v.patientName, v.visitType, v.stageEn,
      isAnc ? v.vitals?.hb ?? '' : '',
      isAnc ? v.vitals?.systolic ?? '' : '',
      isAnc ? v.vitals?.diastolic ?? '' : '',
      isAnc ? v.vitals?.age ?? '' : '',
      isAnc ? '' : v.vitals?.birthWeight ?? '',
      isAnc ? '' : v.vitals?.temperature ?? '',
      v.evaluation?.riskLevel || 'ROUTINE',
      v.evaluation?.severityLabelEn || 'Routine',
      triggers,
      ref ? ref.status : 'NOT_REQUIRED',
      v.syncStatus,
      v.timestamp,
    ];
  });

  const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Arogyam_RCH_Portal_Export_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
