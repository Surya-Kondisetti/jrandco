import { Component, HostListener, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  @HostListener('window:scroll', ['$event'])
  mobileMenuOpen = false;
  onWindowScroll() {
    // Remove or adjust any logic here that changes the header's transparency
  }
  navItems = [
    { label: 'Home', link: '/', active: false },
    { label: 'Services', link: '/services', active: false },
    { label: 'About', link: '/about', active: false },
    { label: 'Resources', link: '/resources', active: false },
    { label: 'Contact', link: '/contact', active: false }
  ];

  constructor(private router: Router) { }

  ngOnInit() {
    this.updateActiveNavItem();
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.updateActiveNavItem();
      }
    });
  }

  updateActiveNavItem() {
    const currentRoute = this.router.url;
    this.navItems.forEach(item => {
      item.active = currentRoute === item.link;
    });
  }
}
