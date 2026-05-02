import { Component, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.scss']
})
export class SideMenuComponent {
  @Output() currentClick = new EventEmitter<void>();
  @Output() hourlyClick = new EventEmitter<void>();
  @Output() monthlyClick = new EventEmitter<void>();
  @Output() trendsClick = new EventEmitter<void>();
  @Output() mapsClick = new EventEmitter<void>();
  @Output() detailsClick = new EventEmitter<void>();
  @Output() newsClick = new EventEmitter<void>();

  // Événements pour les icônes du bas
  @Output() scrollTopClick = new EventEmitter<void>();
  @Output() refreshClick = new EventEmitter<void>();

  onCurrentClick() {
    this.currentClick.emit();
  }

  onMonthlyClick() {
    this.monthlyClick.emit();
  }

  onTrendsClick() {
    this.trendsClick.emit();
  }

  onHourlyClick() {
    this.hourlyClick.emit();
  }

  onMapsClick() {
    this.mapsClick.emit();
  }

  onDetailsClick() {
    this.detailsClick.emit();
  }

  onNewsClick() {
    this.newsClick.emit();
  }

  onScrollTopClick() {
    console.log('click scroll top');
    this.scrollTopClick.emit();
  }

  onRefreshClick() {
    this.refreshClick.emit();
  }
}
