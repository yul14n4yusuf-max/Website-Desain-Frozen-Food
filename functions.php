<?php
if (!defined('ABSPATH')) {
    exit;
}

/**
 * FROSTA: load the original HTML site's CSS and JavaScript without changing
 * its menu structure or front-end demo behavior.
 */
function frosta_html_theme_enqueue_assets() {
    $theme_uri = get_template_directory_uri();
    $theme_dir = get_template_directory();

    wp_enqueue_style(
        'frosta-original-style',
        $theme_uri . '/css/style.css',
        array(),
        file_exists($theme_dir . '/css/style.css') ? filemtime($theme_dir . '/css/style.css') : '1.0.0'
    );

    wp_enqueue_script(
        'frosta-products',
        $theme_uri . '/js/products.js',
        array(),
        file_exists($theme_dir . '/js/products.js') ? filemtime($theme_dir . '/js/products.js') : '1.0.0',
        true
    );

    wp_enqueue_script(
        'frosta-admin',
        $theme_uri . '/js/admin.js',
        array('frosta-products'),
        file_exists($theme_dir . '/js/admin.js') ? filemtime($theme_dir . '/js/admin.js') : '1.0.0',
        true
    );

    wp_enqueue_script(
        'frosta-live-chat',
        $theme_uri . '/js/live-chat.js',
        array('frosta-admin'),
        file_exists($theme_dir . '/js/live-chat.js') ? filemtime($theme_dir . '/js/live-chat.js') : '1.0.0',
        true
    );

    wp_enqueue_script(
        'frosta-main',
        $theme_uri . '/js/main.js',
        array('frosta-products', 'frosta-admin'),
        file_exists($theme_dir . '/js/main.js') ? filemtime($theme_dir . '/js/main.js') : '1.0.0',
        true
    );

    wp_add_inline_script(
        'frosta-main',
        'window.FROSTA_THEME_URL = ' . wp_json_encode($theme_uri) . ';',
        'before'
    );
}
add_action('wp_enqueue_scripts', 'frosta_html_theme_enqueue_assets');
