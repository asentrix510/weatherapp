export const geoApiOptions = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '235e291820msh1f01a3848f1b552p101a4ajsn0147034f3840',
		'x-rapidapi-host': 'wft-geo-db.p.rapidapi.com'
	}
};
export const GEO_API_URL='https://wft-geo-db.p.rapidapi.com/v1/geo/places/%7BplaceId%7D/distance?toPlaceId=Q60';
export const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
export const WEATHER_API_URL = import.meta.env.VITE_WEATHER_API_URL;
