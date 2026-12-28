import React, { useMemo, useState } from 'react';
import {
  CPNS_2026_AGENCIES,
  GENERAL_FORMATIONS,
  findAgencyByName,
} from '../data/cpns2026Formations.js';

const CUSTOM_VALUE = '__CUSTOM__';

export default function TargetSelectorFields({
  agency,
  formation,
  onChangeAgency,
  onChangeFormation,
  optionalLabel = false,
}) {
  const kementerianList = useMemo(
    () => CPNS_2026_AGENCIES.filter((a) => a.group === 'Kementerian'),
    []
  );
  const lembagaList = useMemo(
    () => CPNS_2026_AGENCIES.filter((a) => a.group === 'Lembaga & Badan'),
    []
  );

  const matchedAgency = findAgencyByName(agency);
  const availableFormations = matchedAgency ? matchedAgency.formations : GENERAL_FORMATIONS;

  const [customAgencyMode, setCustomAgencyMode] = useState(
    () => Boolean(agency && agency !== 'Instansi Pusat / Daerah' && !matchedAgency)
  );
  const [customFormationMode, setCustomFormationMode] = useState(
    () =>
      Boolean(
        formation &&
          formation !== 'Formasi Umum CPNS' &&
          !availableFormations.includes(formation)
      )
  );

  const agencySelectValue = customAgencyMode
    ? CUSTOM_VALUE
    : matchedAgency
    ? matchedAgency.name
    : '';

  const formationSelectValue = customFormationMode
    ? CUSTOM_VALUE
    : availableFormations.includes(formation)
    ? formation
    : '';

  function handleAgencySelect(e) {
    const val = e.target.value;
    if (val === '') {
      setCustomAgencyMode(false);
      setCustomFormationMode(false);
      onChangeAgency('Instansi Pusat / Daerah');
      onChangeFormation('Formasi Umum CPNS');
      return;
    }
    if (val === CUSTOM_VALUE) {
      setCustomAgencyMode(true);
      onChangeAgency('');
      return;
    }
    setCustomAgencyMode(false);
    setCustomFormationMode(false);
    const found = findAgencyByName(val);
    onChangeAgency(val);
    if (found && !found.formations.includes(formation)) {
      onChangeFormation(found.formations[0] || 'Formasi Umum CPNS');
    }
  }

  function handleFormationSelect(e) {
    const val = e.target.value;
    if (val === '') {
      setCustomFormationMode(false);
      onChangeFormation('Formasi Umum CPNS');
      return;
    }
    if (val === CUSTOM_VALUE) {
      setCustomFormationMode(true);
      onChangeFormation('');
      return;
    }
    setCustomFormationMode(false);
    onChangeFormation(val);
  }

  return (
    <>
      <div className="field">
        <label>
          Target Instansi CPNS 2026 {optionalLabel ? '(Opsional)' : ''}
        </label>
        <select
          className="select"
          value={agencySelectValue}
          onChange={handleAgencySelect}
        >
          <option value="">-- Pilih Instansi CPNS 2026 (23 Instansi) --</option>
          <optgroup label="Kementerian (14 Instansi)">
            {kementerianList.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} ({item.slots.toLocaleString('id-ID')} slot)
              </option>
            ))}
          </optgroup>
          <optgroup label="Lembaga & Badan (9 Instansi)">
            {lembagaList.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} ({item.slots.toLocaleString('id-ID')} slot)
              </option>
            ))}
          </optgroup>
          <option value={CUSTOM_VALUE}>Instansi Lainnya (Ketik manual...)</option>
        </select>

        {customAgencyMode && (
          <input
            className="input"
            style={{ marginTop: 8 }}
            value={agency === 'Instansi Pusat / Daerah' ? '' : agency}
            onChange={(e) => onChangeAgency(e.target.value)}
            placeholder="Ketik nama instansi / pemda targetmu..."
          />
        )}

        {matchedAgency && !customAgencyMode && (
          <div
            style={{
              marginTop: 7,
              fontSize: 12,
              color: 'var(--blue)',
              background: 'var(--blue-soft)',
              padding: '6px 10px',
              borderRadius: 8,
              fontWeight: 600,
            }}
          >
            CPNS 2026: {matchedAgency.slots.toLocaleString('id-ID')} slot · Est. rasio{' '}
            {matchedAgency.ratio}
          </div>
        )}
      </div>

      <div className="field">
        <label>
          Target Formasi Jabatan {optionalLabel ? '(Opsional)' : ''}
        </label>
        <select
          className="select"
          value={formationSelectValue}
          onChange={handleFormationSelect}
        >
          <option value="">
            {matchedAgency && !customAgencyMode
              ? `-- Pilih Formasi di ${matchedAgency.name} --`
              : '-- Pilih Formasi Jabatan --'}
          </option>
          {availableFormations.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
          <option value={CUSTOM_VALUE}>Jabatan Lainnya (Ketik manual...)</option>
        </select>

        {customFormationMode && (
          <input
            className="input"
            style={{ marginTop: 8 }}
            value={formation === 'Formasi Umum CPNS' ? '' : formation}
            onChange={(e) => onChangeFormation(e.target.value)}
            placeholder="Ketik nama formasi jabatan spesifik..."
          />
        )}
      </div>
    </>
  );
}
