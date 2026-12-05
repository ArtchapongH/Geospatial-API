const express = require('express');
const router = express.Router();
const pool = require('../db/database');

router.get('/', async (req, res) => {
    try {
        if (!process.env.CONNECTION_STRING) {
            return res.status(500).json({ error: 'CONNECTION_STRING is not set' });
        }

        const simplify = Number(req.query.simplify ?? 0.005);
        const precision = Number.parseInt(req.query.precision ?? '5', 10);

        const result = await pool.query(
            `
            SELECT json_build_object(
                'type', 'FeatureCollection',
                'features', COALESCE(json_agg(
                    json_build_object(
                        'type', 'Feature',
                        'geometry', ST_AsGeoJSON(
                            ST_SimplifyPreserveTopology(ST_Transform(geom, 4326), $1),
                            $2
                        )::json,
                        'properties', to_jsonb(t) - 'geom'
                    )
                ), '[]'::json)
            ) AS geojson
            FROM tha_admin1 AS t
            `,
            [Number.isFinite(simplify) ? simplify : 0.005, Number.isFinite(precision) ? precision : 5]
        );

        res.json(result.rows[0].geojson);
    } catch (error) {
        console.error('Error fetching tha_admin1', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


module.exports = router;