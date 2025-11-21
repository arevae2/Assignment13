
$(document).ready(function () {
  const sizes = {
    small: "17px",
    medium: "21px",
    large: "26px",
  };

  $(".text-btn").on("click", function () {
    const size = $(this).data("size");

    $("p").css("font-size", sizes[size]);

    $(".text-btn").removeClass("active");
    $(this).addClass("active");
  });

  $('[data-size="medium"]').addClass("active");
});
$("#print-btn").on("click", function () {
  window.print();
});