import { Component } from '@angular/core';

import { AlertService } from '../../core/services/alert.service';
import { DialogService } from '../../core/services/dialog.service';
import { AppComponent } from '../../shared/views/extendable/app-component';

@Component({
  selector: 'app-about',
  templateUrl: 'about.component.html'
})
export class AboutComponent extends AppComponent {
  rateLimitExceededResponse = JSON.stringify(
    {
      statusCode: 429,
      error: 'Limite de requisições excedido para o período de tempo.',
    },
    null,
    2,
  );

  constructor(
    protected alertService: AlertService,
    protected dialogService: DialogService,
  ) {
    super();
  }
}
