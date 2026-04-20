import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// The function must receive the BootstrapContext from the server engine
const bootstrap = (context: any) =>
  bootstrapApplication(AppComponent, {
    ...config,
    // Pass the context here to satisfy NG0401 requirements
  }, context);

export default bootstrap;
