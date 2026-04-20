import { useState } from 'react'
import { YMaps, Map, Placemark } from 'react-yandex-maps'
import { mapDefaults } from '../../utils/yandex'
import { useSelector } from 'react-redux'

export default function MapContent({
  setData,
  data,
  setAddress,
  setPlacemarkGeometry,
  cls,
}) {
  const [ymapsApi, setYmapsApi] = useState(null)
  const { yandexKey } = useSelector((state) => state.address)

  const onMapClick = (e) => {
    const coords = e.get('coords')
    setData({ lat: coords[0], long: coords[1] })
    setPlacemarkGeometry(coords)

    if (ymapsApi) {
      ymapsApi.geocode(coords).then((res) => {
        const firstGeoObject = res.geoObjects.get(0)
        if (firstGeoObject) {
          setAddress(firstGeoObject.getAddressLine())
        }
      })
    }
  }

  return (
    <div className={cls.map} style={{ height: '300px', width: '100%' }}>
      <YMaps query={{ apikey: yandexKey, lang: 'ru_RU', load: 'package.full' }}>
        <Map
          onLoad={(api) => setYmapsApi(api)}
          onClick={onMapClick}
          width="100%"
          height="100%"
          state={{
            center: [data.lat, data.long],
            zoom: 16,
          }}
          defaultState={mapDefaults}
        >
          {data.lat && data.long && <Placemark geometry={[data.lat, data.long]} />}
        </Map>
      </YMaps>
    </div>
  )
}