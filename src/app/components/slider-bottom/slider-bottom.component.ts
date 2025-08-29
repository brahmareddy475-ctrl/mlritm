import { Component, OnInit } from '@angular/core';
declare var jquery:any;
declare var $ :any;

@Component({
  selector: 'app-slider-bottom',
  templateUrl: './slider-bottom.component.html',
  styleUrls: ['./slider-bottom.component.css']
})
export class SliderBottomComponent implements OnInit {

  constructor() { }

  ngOnInit() {
    $(".filter-button").click(() =>{
      var value = $(this).attr('data-filter');
      
      if(value == "all")
      {
          $('.filter').show('1000');
      }
      else
      {
          $(".filter").not('.'+value).hide('3000');
          $('.filter').filter('.'+value).show('3000');
          
      }
  });
  
  if ($(".filter-button").removeClass("active")) {
$(this).removeClass("active");
}
$(this).addClass("active");


   
  }

}
