import React from 'react'
import { useBoxes } from '../state/BoxesContext'

export default function ListView(){
  const { boxes } = useBoxes();

  return (
    <div className="container">
      <div className="card">
        <h2>Saved Boxes</h2>
        {boxes.length===0 ? <div className="small">No boxes saved yet.</div> : (
          <div style={{overflowX:'auto'}}>
            <table className="table">
              <thead>
                <tr>
                  <th>Receiver</th>
                  <th>Weight (kg)</th>
                  <th>Color</th>
                  <th>Country</th>
                  <th>Shipping Cost (INR)</th>
                </tr>
              </thead>
              <tbody>
                {boxes.map(b=>(
                  <tr key={b.id}>
                    <td>{b.receiver}</td>
                    <td>{b.weight}</td>
                    <td><div className="color-box" title={b.colorRgb} style={{backgroundColor: b.isoColor || 'rgb'+b.colorRgb}}></div></td>
                    <td>{b.country}</td>
                    <td>₹ {Number(b.cost).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
