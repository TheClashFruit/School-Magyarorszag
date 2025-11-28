import { useEffect, useState } from "react";
import Map from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

export default function App() {
  const countryCode = 'hu';
  const url = `https://restcountries.com/v3.1/alpha/${countryCode}`;

  const [data, setData] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch(url)
      .then(j => j.json())
      .then(r => {
        setData(r);
        setLoading(false);
      })
      .catch(error => {
        console.error('Hiba történt az adatok lekérésekor:', error);
        setLoading(false);
      });
  }, [url]);

  if (loading) {
    return <div>Betöltés...</div>;
  }

  if (!data || data.length === 0) {
    return <div>Nincs adat</div>;
  }

  const country = data[0];
  const nativeName = country.name.nativeName[Object.keys(country.name.nativeName)[0]].official;

  return (
    <>
      <div className="bg-image" style={{ backgroundImage: `url(${country.flags.png})` }} />

      <div>
        <h1>{country.flag} {nativeName} {country.flag}</h1>
        
        <div>
          <ul>
            <li>
              <strong>Fizető eszköz(ök):</strong> {Object.keys(country.currencies).map((c) => `${country.currencies[c].name} (${country.currencies[c].symbol})`).join(',')}
            </li>
            <li>
              <strong>Főváros:</strong> {country.capital[0]}
            </li>
            <li>
              {country.borders && country.borders.length > 0 && (
                <>
                  <strong>Határos ország(ok):</strong>
                  <ul>
                    {country.borders.map((border: any) => (
                      <li key={border}>{border}</li>
                    ))}
                  </ul>
                </>
              )}
              {(!country.borders || country.borders.length === 0) && (
                <strong>Nincs határos ország.</strong>
              )}
            </li>

            <li>
              <Map
                initialViewState={{
                  longitude: country.latlng[1],
                  latitude: country.latlng[0],
                  zoom: 3
                }}
                projection={'globe'}
                style={{width: 600, height: 400}}
                mapStyle="https://cdn.theclashfruit.me/maps/topo_light.json"
              />
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
