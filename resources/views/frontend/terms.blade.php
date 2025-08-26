@extends('layouts.front-main')

@section('csrf', true)
@section('recaptcha', true)

@section('title')
    Terms
@endsection

@section('body')
    <header id="privacy-header"></header>
    <div id="terms"></div>
    <footer id="footer"></footer>
@endsection
