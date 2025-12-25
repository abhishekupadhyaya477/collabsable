import { Component, inject, input, OnInit } from '@angular/core';
import { CollapsableService } from '../../services/collapsable.service';

@Component({
  selector: 'app-chilldren-collapse',
  standalone: true,
  imports: [],
  templateUrl: './chilldren-collapse.component.html',
  styleUrl: './chilldren-collapse.component.css',
})
export class ChilldrenCollapseComponent implements OnInit {
  folderData = input<any>();
  collapsedState: Map<number, boolean> = new Map();  // ✅ Track state per folder ID
  appServ = inject(CollapsableService);

  ngOnInit(): void {
    // Initialize all folders as expanded (not collapsed)
    this.folderData()?.forEach((folder: any) => {
      this.collapsedState.set(folder.id, false);
    });
  }

  handleClick(folder: any) {
    // ✅ Toggle only the clicked folder's state
    const currentState = this.collapsedState.get(folder.id) ?? false;
    this.collapsedState.set(folder.id, !currentState);
  }

  isCollapsed(folderId: number): boolean {
    return this.collapsedState.get(folderId) ?? false;
  }
}