/**
 * Normalize a JSON-FG document for the viewer.
 *
 * JSON-FG allows both a FeatureCollection and a single Feature as a top-level
 * document. The viewer works on a FeatureCollection, so wrap a standalone
 * Feature (keeping its coordinate reference system when present).
 *
 * @param {object} data Parsed JSON-FG document
 * @returns {object} FeatureCollection or the input unchanged
 */
export function normalizeJsonFg( data ) {

	if ( data !== null && typeof data === 'object' && data.type === 'Feature' ) {

		const featureCollection = {
			type: 'FeatureCollection',
			features: [ data ]
		};

		if ( data.coordRefSys ) featureCollection.coordRefSys = data.coordRefSys;

		return featureCollection;

	}

	return data;

}