@extends('layouts.front-main')

@section('csrf', true)
@section('recaptcha', true)

@section('title')
    Pricing
@endsection

@section('body')
    <header id="pricing-header"></header>
    <div id="pricing"></div>
    <footer id="footer"></footer>
@endsection
