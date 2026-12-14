<?php
/**
 * Plugin Name:       RCVDA Suspensions & Exclusions
 * Description:       Living dashboard of school suspensions and permanent exclusions across the five Tees Valley authorities, via the [rcvda_suspensions_exclusions] shortcode. KPI tiles, hand-built SVG charts (suspension rate, permanent-exclusion rate, % of pupils suspended at least once, trend, by phase, by reason family, by sex, free school meals and SEN, and days of learning lost; a within-year termly view; permanent exclusions by SEN, free school meals and reason; school counts; and an indicative, provisional cost-of-exclusion section) and a GSS-keyed choropleth of suspension rate — read live from the public open-data repo over the jsDelivr CDN, with automatic fallback to a bundled copy. Data lives in rcvda/tees-valley-suspensions-exclusions.
 * Version:           0.3.3
 * Author:            RCVDA
 * License:           MIT
 * Text Domain:       rcvda-suspensions-exclusions
 * GitHub Plugin URI: rcvda/rcvda-suspensions-exclusions
 * Primary Branch:    main
 * Release Asset:     true
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'RCVDA_SX_VER', '0.3.3' );
define( 'RCVDA_SX_URL', plugin_dir_url( __FILE__ ) );
define( 'RCVDA_SX_DIR', plugin_dir_path( __FILE__ ) );

/**
 * Default git ref (branch or release tag) used to build the live jsDelivr URLs.
 * The data repo is rebuilt on `main` whenever a new DfE release lands, so 'main'
 * is the right default; jsDelivr caches a branch for up to ~12h. Override per
 * dashboard with the `ref` shortcode attribute, or globally with the
 * `rcvda_sx_ref` filter.
 */
function rcvda_sx_default_ref() {
	return apply_filters( 'rcvda_sx_ref', 'main' );
}

/**
 * Registry of datasets this dashboard can render, keyed by a short slug.
 */
function rcvda_sx_datasets() {
	$datasets = array(
		'tees-valley' => array(
			'repo'  => 'rcvda/tees-valley-suspensions-exclusions',
			'data'  => 'data/suspensions-exclusions-data.json',
			'geo'   => 'data/geo/tv-boroughs.geojson',
			'label' => 'Tees Valley',
		),
	);
	return apply_filters( 'rcvda_sx_datasets', $datasets );
}

/** Build a jsDelivr CDN URL for a repo file at a given ref. */
function rcvda_sx_cdn_url( $repo, $path, $ref = '' ) {
	$ref = $ref ? $ref : rcvda_sx_default_ref();
	return sprintf( 'https://cdn.jsdelivr.net/gh/%s@%s/%s', $repo, rawurlencode( $ref ), ltrim( $path, '/' ) );
}

/** Register (but do not enqueue) assets. Enqueued on demand by the shortcode. */
function rcvda_sx_register_assets() {
	wp_register_style( 'rcvda-sx', RCVDA_SX_URL . 'assets/css/sx.css', array(), RCVDA_SX_VER );
	wp_register_script( 'rcvda-sx', RCVDA_SX_URL . 'assets/js/sx.js', array(), RCVDA_SX_VER, true );
}
add_action( 'init', 'rcvda_sx_register_assets' );

/**
 * [rcvda_suspensions_exclusions data="tees-valley" source="live" ref="" title=""]
 *
 * data   — dataset slug from the registry (default "tees-valley").
 * source — "live" (default): load from the jsDelivr CDN, falling back to the
 *          copies bundled inside the plugin if the CDN is unreachable. "bundled":
 *          use only the bundled copies — self-contained, zero external request.
 * ref    — git branch or release tag for live data (default: filterable "main").
 * title  — heading shown in the dashboard masthead. Default is none: the dashboard
 *          renders no title of its own, so the WordPress page title stands alone.
 */
function rcvda_sx_shortcode( $atts ) {
	$atts = shortcode_atts(
		array( 'data' => 'tees-valley', 'source' => 'live', 'ref' => '', 'title' => '' ),
		$atts,
		'rcvda_suspensions_exclusions'
	);

	wp_enqueue_style( 'rcvda-sx' );
	wp_enqueue_script( 'rcvda-sx' );

	$datasets = rcvda_sx_datasets();
	$data     = trim( $atts['data'] );
	$set      = isset( $datasets[ $data ] ) ? $datasets[ $data ] : null;
	$source   = ( 'bundled' === strtolower( $atts['source'] ) ) ? 'bundled' : 'live';

	$bundled_data  = RCVDA_SX_URL . 'assets/data/suspensions-exclusions-data.json';
	$bundled_geo   = RCVDA_SX_URL . 'assets/data/geo/tv-boroughs.geojson';
	$bundled_gloss = RCVDA_SX_URL . 'assets/data/glossary/rcvda.json';

	if ( $set && 'live' === $source ) {
		$src   = rcvda_sx_cdn_url( $set['repo'], $set['data'], $atts['ref'] );
		$fb    = $bundled_data;
		$gsrc  = rcvda_sx_cdn_url( $set['repo'], $set['geo'], $atts['ref'] );
		$gfb   = $bundled_geo;
		$glsrc = rcvda_sx_cdn_url( 'rcvda/rcvda-glossary', 'build/rcvda/glossary.json', 'main' );
		$glfb  = $bundled_gloss;
	} else {
		$src = $bundled_data; $fb = '';
		$gsrc = $bundled_geo; $gfb = '';
		$glsrc = $bundled_gloss; $glfb = '';
	}

	$title = trim( $atts['title'] );
	if ( 'none' === strtolower( $title ) ) { $title = ''; }
	$area = ( $set && isset( $set['label'] ) ) ? $set['label'] : 'Tees Valley';

	static $n = 0; $n++;
	$id = 'rcvda-sx-' . $n;

	return sprintf(
		'<div class="rcvda-sx" id="%s" data-src="%s" data-fallback="%s" data-geo="%s" data-geo-fallback="%s" data-gloss="%s" data-gloss-fallback="%s" data-title="%s" data-area="%s"></div>',
		esc_attr( $id ), esc_url( $src ), esc_url( $fb ), esc_url( $gsrc ), esc_url( $gfb ),
		esc_url( $glsrc ), esc_url( $glfb ), esc_attr( $title ), esc_attr( $area )
	);
}
add_shortcode( 'rcvda_suspensions_exclusions', 'rcvda_sx_shortcode' );
