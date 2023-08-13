import { animate, animateChild, style, transition, trigger, stagger, query, state } from '@angular/animations';

export const fadeInAnimation = [
  trigger('fade', [
    transition('void => *', [
      style({ opacity: 0 }),
      animate(2000, style({ opacity: 1 }))
    ])
  ])
];

export const pageAnimation = [trigger('item', [
  transition(':enter', [
    style({ transform: 'scale(0.5)', opacity: 0 }),  // initial
    animate('0.7s cubic-bezier(.8, -0.6, 0.26, 1.6)',
      style({ transform: 'scale(1)', opacity: 1 }))  // final
  ]),
  transition(':leave', [
    style({ transform: 'scale(1)', opacity: 1, height: '*' }),
    animate('0.6s cubic-bezier(.8, -0.6, 0.2, 1.5)',
      style({
        transform: 'scale(0.5)', opacity: 0,
        height: '0px', margin: '0px'
      }))
  ])
]),
trigger('list', [
  transition(':enter', [
    query('@item', stagger(150, animateChild()))
  ]),
  transition(':leave', [
    query('@item', stagger(25, animateChild()))
  ]),
])];

export const indicatorRotate = [
  trigger('indicatorRotate', [
    state('collapsed', style({ transform: 'rotate(90deg)' })),
    state('expanded', style({ transform: 'rotate(0deg)' })),
    transition('expanded <=> collapsed',
      animate('500ms cubic-bezier(0.4,0.0,0.2,1)')
    ),
  ]),
  trigger('openClose', [
    // ...
    state('open', style({
      height: '60px'
    })),
    state('close', style({
      height: '50px'
    })),
    transition('* => close', [
      animate('0.5s')
    ]),
    transition('* => open', [
      animate('0.5s')
    ]),
  ])
];
