import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AI_CAPABILITIES,
  PROFILE,
  PROJECTS,
  SKILLS,
  SOCIAL_LINKS
} from '../../data/portfolio.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  readonly profile = PROFILE;
  readonly socialLinks = SOCIAL_LINKS;
  readonly aiCapabilities = AI_CAPABILITIES;
  readonly featuredSkills = SKILLS.filter((skill) => skill.highlight);
  readonly featuredProjects = PROJECTS.filter((project) => project.featured);

  readonly activeRoleIndex = signal(0);

  ngOnInit(): void {
    const intervalId = setInterval(() => {
      this.activeRoleIndex.update((idx) => (idx + 1) % this.profile.rotatingRoles.length);
    }, 3000);

    this.destroyRef.onDestroy(() => clearInterval(intervalId));
  }
}
