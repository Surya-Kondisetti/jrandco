import { Component } from '@angular/core';

@Component({
  selector: 'app-featured-resources1',
  templateUrl: './featured-resources1.component.html',
  styleUrls: ['./featured-resources1.component.css']
})
export class FeaturedResources1Component {
 title = 'Featured Resources';

  featuredResources = [
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Guide',
      duration: '45 min read',
      title: 'Ultimate Guide to Digital Transformation',
      description: 'A detailed guide covering all aspects of digital transformation, from strategy to implementation.',
      actionText: 'Download Guide',
      icon: 'ri-download-2-line'
    },
    {
      imageUrl: 'https://via.placeholder.com/800x400',
      type: 'Video Series',
      duration: '60 min',
      title: 'Mastering Cloud Computing',
      description: 'A series of videos that take you from the basics to advanced topics in cloud computing.',
      actionText: 'Watch Series',
      icon: 'ri-play-line'
    }
  ];
}
