import {AfterViewInit, Component} from '@angular/core';
import * as L from 'leaflet';

interface Feature {
  id: number;
  label: string;
  latLng: L.LatLngExpression;
}

@Component({
  selector: 'app-maps',
  imports: [],
  templateUrl: './maps.page.html',
  styleUrl: './maps.page.scss'
})
export class MapsPage implements AfterViewInit {
  protected map!: L.Map;
  protected points = [[-5.3504076,-49.0956614], [-5.3349551,-49.0902158], [-5.366143,-49.0262959]];
  protected features: Feature[] = [
    {
      id: 1,
      label: "Unifesspa Câmpus I",
      latLng: [-5.3504076,-49.0956614]
    },
    {
      id: 2,
      label: "Unifesspa Câmpus II",
      latLng: [-5.3349551,-49.0902158]
    },
    {
      id: 3,
      label: "Unifesspa Câmpus III",
      latLng: [-5.366143,-49.0262959]
    }
  ];
  private initMap(): void {
    this.map = L.map('map', {
      center: [-5.3695169,-49.0673312],
      zoom: 13
    });

    const tiles = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      minZoom: 3,
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    });

    tiles.addTo(this.map);
    this.addPointsToMap();
  }

  private addPointsToMap(): void {
    this.features.forEach(feature => {
      const marker = L.marker(feature.latLng);
      marker.on('click', function(e) {
        alert(`Coordinates [lat=${e.latlng.lat}, lng=${e.latlng.lng}]`);
      });
      marker.addTo(this.map).bindTooltip(`${feature.label}`, {direction:'top', sticky: false, opacity:0.8, offset:[0, -22] });
    });
  }

  public ngAfterViewInit(): void {
    this.initMap();
  }
}
