import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ContentComponent } from './modules/content/content.component';
import { EventpageComponent } from './modules/content/eventpage/eventpage.component';
import { ExaminationpageComponent } from './modules/content/examinationpage/examinationpage.component';
import { GalleryDetailsComponent } from './modules/content/gallery/gallery-details/gallery-details.component';
import { GalleryComponent } from './modules/content/gallery/gallery.component';
import { SuccessStoriesComponent } from './components/success-stories/success-stories.component';
import { AwardsRecognitionComponent } from './components/awards-recognition/awards-recognition.component';
import { CampusEventsCalendarComponent } from './modules/content/campus-events-calendar/campus-events-calendar.component';
import { PageNotFoundComponent } from './modules/content/page-not-found/page-not-found.component';
import { ExamsectionComponent } from './examsection/examsection.component';

const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'marri-laxman-reddy/:slug', component: ContentComponent,},
  { path: 'content/:slug', component: GalleryDetailsComponent,},
    { path: 'events-page', component: EventpageComponent },
    { path: 'examinations', component: ExaminationpageComponent },
    { path: "gallery", component: GalleryComponent },
    { path: "success-stories", component: SuccessStoriesComponent },
    //  { path: 'admission_registration_form', component: AdmisionRegistrationComponent },
    { path: 'awards-recognition', component: AwardsRecognitionComponent },
    { path: 'campus-events-calendar', component: CampusEventsCalendarComponent },
    { path: "**", component: PageNotFoundComponent },
    //{ path:'news',component: NewsComponent },
    { path:'examsection',component:ExamsectionComponent },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
