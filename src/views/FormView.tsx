import React, { useState } from 'react'
import { useBoxes } from '../state/BoxesContext'

function hexToRgb(hex: string) {
  // accept #RRGGBB or #RGB
  let h = hex.replace('#','');
  if (h.length===3) h = h.split('').map(s=>s+s).join('');
  const bigint = parseInt(h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `(${r}, ${g}, ${b})`;
}

export default function FormView(){
  const { addBox } = useBoxes();
  const [receiver, setReceiver] = useState('');
  const [weight, setWeight] = useState<number>(0);
  const [color, setColor] = useState('#ffffff');
  const [country, setCountry] = useState('Sweden');
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  function validate(){
    const e:string[] = [];
    if (!receiver.trim()) e.push('Receiver name is required.');
    if (weight === null || weight === undefined) e.push('Weight is required.');
    if (weight < 0) e.push('Negative weight not permitted; defaulting to zero.');
    if (!country) e.push('Destination country is required.');
    setErrors(e);
    return e.length === 0;
  }

  async function onSave(e?:React.FormEvent){
    e?.preventDefault();
    if (weight < 0) {
      setWeight(0);
    }
    const ok = validate();
    if (!ok) return;
    setSaving(true);
    try {
      await addBox({
        receiver: receiver.trim(),
        weight: Number(weight),
        colorRgb: hexToRgb(color),
        country,
      });
      // reset
      setReceiver('');
      setWeight(0);
      setColor('#ffffff');
      setCountry('Sweden');
      setErrors([]);
      alert('Saved successfully.');
    } catch (err) {
      alert('Error saving box.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Add box</h2>
        <form onSubmit={onSave}>
          <div className="form-grid">
            <div>
              <label className="label">Receiver name</label>
              <input value={receiver} onChange={e=>setReceiver(e.target.value)} className="input" />
            </div>
            <div>
              <label className="label">Weight (kg)</label>
              <input type="number" step="0.01" value={weight} onChange={e=>setWeight(Number(e.target.value))} className="input" />
            </div>

            <div>
              <label className="label">Box colour</label>
              <input type="color" value={color} onChange={e=>setColor(e.target.value)} className="input" style={{height:44,padding:4}} />
              <div className="small" style={{marginTop:6}}>RGB: {hexToRgb(color)}</div>
            </div>

            <div>
              <label className="label">Destination country</label>
              <select value={country} onChange={e=>setCountry(e.target.value)} className="input">
                <option>Sweden</option>
                <option>China</option>
                <option>Brazil</option>
                <option>Australia</option>
              </select>
            </div>
          </div>

          {errors.length>0 && (
            <div style={{marginTop:12}}>
              {errors.map((x,i)=>(<div className="error" key={i}>{x}</div>))}
            </div>
          )}

          <div style={{marginTop:12, display:'flex', justifyContent:'flex-end'}}>
            <button className="btn" disabled={saving} type="submit">{saving ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
