import {Component, signal, computed} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
@Component({
  selector:'app-root', standalone:true,
  template: `<h1>Day passes</h1>
    <button (click)="add()">Add pass</button>
    <button (click)="reset()">Reset</button>
    <p>{{count()}} passes · {{price()}} EUR</p>`
})
class App {
  count=signal(0);
  price=computed(()=>this.count()*(this.count()>=5?8:10));
  add(){ this.count.update(n=>n+1); }
  reset(){ this.count.set(0); }
}
bootstrapApplication(App).catch(console.error);
