import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdmisionRegistrationService } from '../services/admision-registration.service';

@Component({
  selector: 'app-admision-registration',
  templateUrl: './admision-registration.component.html',
  styleUrls: ['./admision-registration.component.css']
})
export class AdmisionRegistrationComponent implements OnInit {

  status: any;
  message: any;
  formValue: any;
  errors: any;
  subid:any;
  userForm: FormGroup;
  titleControl: FormControl;
  enquiry_forControl: FormControl;
  nameControl: FormControl;

  emailControl: FormControl;
  phoneControl: FormControl;
  genderControl:FormControl;
  father_nameControl:FormControl;
 
  qualified_testControl:FormControl;
  ts_eamcet_specify_rank_herControl:FormControl;
  ap_eamcet_specify_rank_herControl:FormControl;
  interControl:FormControl;
  sscControl:FormControl;
  categoryControl:FormControl;
  courseControl:FormControl;
  address_for_correspondenceControl:FormControl;
  permanent_addressControl:FormControl;

  
  static isValidEmail(control: FormControl) : any {
    const email_regexp = /^[a-z0-9!#$%&'*+\/=?^_`{|}~.-]+@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*$/i;
    return email_regexp.test(control.value) ? null : {
      invalidEmail: true
    };
  }
  // constructor(fb: FormBuilder, private authService: AuthService, private router: Router
  //   , private pricingService: PricingService) {
  //   this.passwordControl = fb.control('', [Validators.required, Validators.minLength(6)
  //   ]);
  //   this.confirmationControl = fb.control('', [Validators.required, Validators.minLength(6)]);
  //   this.nameControl = fb.control('', [Validators.required, Validators.minLength(3)]);
  //   this.emailControl = fb.control('', [Validators.required, RegisterComponent.isValidEmail]);
  //   this.passwordForm = fb.group({
  //     password: this.passwordControl,
  //     password_confirmation: this.confirmationControl
  //   }, { validator: RegisterComponent.samePassword }
  //   );
  //   this.userForm = fb.group({
  //     email: this.emailControl,
  //     name: this.nameControl,
  //     passwordForm: this.passwordForm
  //   });

  // }
  constructor(fb: FormBuilder, private router: Router
    , private admisionservice:AdmisionRegistrationService)
    {

    this.genderControl = fb.control('',[Validators.required]);
   
    this.titleControl = fb.control('');
    this.enquiry_forControl = fb.control('', [Validators.required, Validators.minLength(5)]);
    this.nameControl = fb.control('', [Validators.required, Validators.minLength(3)]);
    //this.emailControl = fb.control('',[AdmisionRegistrationComponent.isValidEmail]);
    this.emailControl = fb.control('',[Validators.email]);
    this.phoneControl = fb.control('',[Validators.required, Validators.minLength(10)]);
    this.father_nameControl = fb.control('',[Validators.required, Validators.minLength(3)]);
    this.qualified_testControl = fb.control('',[Validators.required]);
    this.ts_eamcet_specify_rank_herControl = fb.control('');
    this.ap_eamcet_specify_rank_herControl = fb.control('');
    this.interControl = fb.control('',[Validators.required]);
    this.sscControl = fb.control('',[Validators.required]);
    this.categoryControl = fb.control('',[Validators.required]);
    this.courseControl = fb.control('',[Validators.required]);
    this.address_for_correspondenceControl = fb.control('');
    this.permanent_addressControl = fb.control('');

    
    this.userForm = fb.group({
      email: this.emailControl,
      title: this.titleControl,
      enquiry_for:this.enquiry_forControl,
      full_name:this.nameControl,
      mobile_number:this.phoneControl,
      gender:this.genderControl,
      father_name:this.father_nameControl,
      qulified_test:this.qualified_testControl,
      ts_eamcet_specify_rank:this.ts_eamcet_specify_rank_herControl,
      ap_eamcet_specify_rank:this.ap_eamcet_specify_rank_herControl,
      intermediate:this.interControl,
      ssc:this.sscControl,
      category:this.categoryControl,
      course:this.courseControl,
      address_of_correspondence:this.address_for_correspondenceControl,
      permanent_address:this.permanent_addressControl,  
    });
  }
  login:boolean | undefined;
  userId:string | undefined;
  footerlinks:any;
  ngOnInit(): void {
  }
  registerUser() {
    this.admisionservice.register(this.userForm.value)
      .subscribe(
      (response:any) => {
        const user = response.data;
      //console.log(user);
        if (user) {
          this.status = "success";
          this.message = response['message'];
          this.userForm.reset(); 
          setTimeout(()=>{  
            this.status = false;
          },5000);
       // this.router.navigate(['/admission_registration_form']);
        } else {
          this.errors = response.errors;
        }
      },
        (error: any) => console.log(<any>error));
  }
   reload(){
    location.reload();
  }
}
