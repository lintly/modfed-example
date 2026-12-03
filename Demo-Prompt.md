# Module Federation Demo

This will be a demo for a lunch and learn and for a company demo for how Module Federation works and how we will utilize it here.

## Overview

I want to build out 3 separate sites all within our root project folder that we are on right now.
I want to demonstrate Module Federation and how it will help with rapid development, testing, and security.

We will name the 3 different sites as the following:

- main-app
- operator-app
- diagnostics-app

This will replicate what we are planning on doing for our systems here.
I do not want a monorepo but 3 individual sites that can be ran on their own and also federate specific modules together.

## Shared Functionality

This section is going to describe what each of the 3 sites will do that are all the same.
This will help with how we build out everything.

Here is the list of common functionality that we should use:

- authentication emulation (we want to show how authentication will work but we can just mock it)
- use BBOX (Plainsight's design system library)
- use Plainsight theme and create light/dark mode
- utilize react-router-dom for paths to each site
- use latest React, Vite, and Typescript
- All sites be 100% responsive for mobile devices and tablets

### Installing BBOX

We don't need to worry about any "production" deployment as this will only live locally on my machine.
We have BBOX up in our GitHub Packages.

```bash
## This will go into the .npmrc file for each
## project to reach out to GitHub to fetch BBOX.

registry=https://registry.npmjs.org
@plainsightai:registry=https://npm.pkg.github.com

```

## Flow of the demo

I will first go to our main-app site. It will require me to authenticate.
We store the "token" in sessionStorage.
If this token is not in sessionStorage, require authentication (login page) for all 3 websites.
Since this is module federation, we will have our token in sessionStorage for our main site and we will also store this token in the other 2 sites also.
Once I log in, I will be directed to `/hub' router path and this will load a new component that is called "Hub.tsx" and it will be hosted in our main-app.
This will just say "Home of the Hub!!!".

There will be a left navigation that will have the following options:

- Hub
- Operator
- Diagnostics

The menu item will highlight when we are on that page to let the user know the section they are in.
We will also want to allow a user to log into each site individually also.
In this case, we will not want a left navigation but we will need a local header for logging out of the system.

## Main App (main-app)

This will be host site for the Module Federation demo.

### Layout Of Main

- Topbar
  - height of 50px
  - show logout button on the far right
  - Plainsight logo from BBOX on far left
  - have 2 badges from BBOX showing the following items:
    - Operator ({op-counter})
    - Diagnostics ({diag-counter})
- Left Nav
  - it will expand and collapse with a max-width expanded to be '250px' and when collapsed to be '50px'
  - Menu with the following options "Hub", "Operator", and "Diagnostics", each having an icon that will go with it

### Hub View

Hub will be a component that is in the main-app and it will be local and will have a route of `/hub`.
This will have a link to both "Operator" and "Diagnostics" that will just route to each of those.

## Operator App (operator-app)

This will a component, federated from the operator-app, that will show up in the Main App, in the main body of our host app.
When running this item locally, use App.tsx to load in the same component that we are exposing through Module Federation.
The exposed component, lets call it Operator.tsx, will show a Title saying "Operator View" and then have a button underneath that says "Add Operator Count".
That button will increment a value that will be displayed in both the main-app and also our App.tsx component.

## Diagnostics App (diagnostics-app)

This will a component, federated from the diagnostics-app, that will show up in the Main App, in the main body of our host app.
When running this item locally, use App.tsx to load in the same component that we are exposing through Module Federation.
The exposed component, lets call it Diagnostics.tsx, will show a Title saying "Diagnostics View" and then have a button underneath that says "Add Diagnostics Count".
That button will increment a value that will be displayed in both the main-app and also our App.tsx component.
