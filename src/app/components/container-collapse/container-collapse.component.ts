import { Component, inject, OnInit } from '@angular/core';
import { CollapsableService } from '../../services/collapsable.service';
import { ChilldrenCollapseComponent } from '../chilldren-collapse/chilldren-collapse.component';

@Component({
  selector: 'app-container-collapse',
  standalone: true,
  imports: [ChilldrenCollapseComponent],
  templateUrl: './container-collapse.component.html',
  styleUrl: './container-collapse.component.css',
})
export class ContainerCollapseComponent implements OnInit {
  appServ = inject(CollapsableService);
  folderData!: any;
  ngOnInit(): void {
    this.folderData = this.appServ.collapsableData;
  }
}
