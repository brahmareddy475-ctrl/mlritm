import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { HomeComponent } from './home/home.component';
import { NewsScrollComponent } from './home/news-scroll/news-scroll.component';
import { SliderComponent } from './components/slider/slider.component';
import { TopContentComponent } from './modules/content/top-content/top-content.component';
import { InnerContentComponent } from './modules/content/inner-content/inner-content.component';
import { GalleryComponent } from './modules/content/gallery/gallery.component';
import { EventpageComponent } from './modules/content/eventpage/eventpage.component';
import { ContentComponent } from './modules/content/content.component';
import { CampusEventsCalendarComponent } from './modules/content/campus-events-calendar/campus-events-calendar.component';
import { ExaminationpageComponent } from './modules/content/examinationpage/examinationpage.component';
import { PageNotFoundComponent } from './modules/content/page-not-found/page-not-found.component';
import { AboutCollegeComponent } from './modules/about-college/about-college.component';
import { PlacementComponent } from './components/placement/placement.component';
import { SkillareaComponent } from './components/skillarea/skillarea.component';
import { NewsSectionComponent } from './components/news-section/news-section.component';
import { FacilitiesComponent } from './components/facilities/facilities.component';
import { PopularCoursesComponent } from './components/popular-courses/popular-courses.component';
import { SliderBottomComponent } from './components/slider-bottom/slider-bottom.component';
import { ExamsectionComponent } from './examsection/examsection.component';
import { FooterComponent } from './components/footer/footer.component';
import { NewsComponent } from './modules/content/inner-content/news/news.component';
import { GalleryDetailsComponent } from './modules/content/gallery/gallery-details/gallery-details.component';
import { DataService } from './services/data.service';
import { SuccessStoriesComponent } from './components/success-stories/success-stories.component';
import { AwardsRecognitionComponent } from './components/awards-recognition/awards-recognition.component';
import { FaculityComponent } from './modules/content/inner-content/faculity/faculity.component';
import { HandbookComponent } from './modules/content/inner-content/handbook/handbook.component';
import { SafeHtmlPipe } from './modules/content/safe-html.pipe';
import { ImageFilterPipe } from './modules/content/image-filter.pipe';
import { AdmisionRegistrationComponent } from './admision-registration/admision-registration.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DetailComponent } from './modules/content/inner-content/detail/detail.component';
import { DropdownDirective } from './directive/dropdown.directive';
import { ClickOutside } from './directive';
import { DialogComponent } from './dialog/dialog.component';
import { CoursesComponent } from './courses/courses.component';
import { CourseOfferComponent } from './components/course-offer/course-offer.component';
import { LoginComponent } from './components/login/login.component';
import { PlacementScrollComponent } from './home/placement-scroll/placement-scroll.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    NewsScrollComponent,
    SliderComponent,
    TopContentComponent,
    InnerContentComponent,
    GalleryComponent,
    EventpageComponent,
    ContentComponent,
    CampusEventsCalendarComponent,
    ExaminationpageComponent,
    PageNotFoundComponent,
    AboutCollegeComponent,
    PlacementComponent,
    SkillareaComponent,
    NewsSectionComponent,
    FacilitiesComponent,
    PopularCoursesComponent,
    SliderBottomComponent,
    ExamsectionComponent,
    FooterComponent,
    NewsComponent,
    GalleryDetailsComponent,
    SuccessStoriesComponent,
    AwardsRecognitionComponent,
    FaculityComponent,
    HandbookComponent,
    SafeHtmlPipe,
    ImageFilterPipe,
    AdmisionRegistrationComponent,
    DetailComponent,
    DropdownDirective,
    ClickOutside,
    DialogComponent,
    CoursesComponent,
    CourseOfferComponent,
    LoginComponent,
    PlacementScrollComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [DataService],
  bootstrap: [AppComponent]
})
export class AppModule { }
