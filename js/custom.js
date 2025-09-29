// banner
loadSlider();
function loadSlider(){
  $('.general_banner').slick({
    infinite: true,
    dots: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
  });
}

function callbanner(x){
  swal({
      title: "Sample Alert",
      text: "You clicked banner " + x,
      icon: "error",
      button: "OK",
  });
}


// header
if ($(window).scrollTop() > 100){
  $('header').addClass('hd-fixed');
}
$(window).scroll(function(){
  if ($(window).scrollTop() > 99){
    $('header').addClass('hd-fixed');
  }else{
    $('header').removeClass('hd-fixed');
  }

  // services
  if ($(window).scrollTop() > 764 && $(window).scrollTop() < 1800){
    $('.ni_services').addClass('active');
  }else{
    $('.ni_services').removeClass('active');
  }

  // solutions
  if ($(window).scrollTop() > 1800 && $(window).scrollTop() < 3385){
    $('.ni_solutions').addClass('active');
  }else{
    $('.ni_solutions').removeClass('active');
  }

  // location
  if ($(window).scrollTop() > 4377){
    $('.ni_location').addClass('active');
  }else{
    $('.ni_location').removeClass('active');
  }
});

// scroll tracker
// window.addEventListener("scroll", (event) => {
//   let scroll = this.scrollY;
//   console.log(scroll)
// });

// system flow (section_4)
function solutions(x){
  $('.preview_cont .preview_img').removeClass('active');
  $('#preview_' + x).addClass('active');

  $('.s4_nav_item').removeClass('active');
  $('#tab_' + x).addClass('active');
}

// nav (mobile)
$('.header_bars').click(function(){
  $('.fa-bars').toggle();
  $('.fa-xmark').toggle();
  $('.nav_cont').slideToggle();
});
$('.nav_cont .nav_item a').click(function(){
  if (window.matchMedia('(max-width: 767px)').matches) {
    $('.header_bars').click();
  }
});



