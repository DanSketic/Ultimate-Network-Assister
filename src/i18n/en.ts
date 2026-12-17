import type { Dict } from './hu';

/**
 * English interface strings.
 *
 * Typed against the Hungarian dictionary, so a key that is added there and
 * forgotten here is a compile error.
 */
export const en: Dict = {
  labels: {
    severity: {
      bad: 'Critical',
      warn: 'Attention',
      info: 'Note',
    },
    status: {
      ok: 'Online',
      warn: 'Warning',
      bad: 'Error',
      idle: 'Unknown',
    },
    provenance: {
      'Felmért': 'Measured',
      'Becsült': 'Inferred',
      'Nem ellenőrzött': 'Unverified',
      'Nem ellenőrizhető': 'Unverifiable',
    },
    linkKind: {
      physical: 'Physical link',
      wireless: 'Wireless association',
      logical: 'Logical link (management)',
      broken: 'Broken link',
    },
    nodeKind: {
      cloud: 'Uplink',
      gateway: 'Gateway',
      switch: 'Switch',
      ap: 'Access point',
      clients: 'Client group',
      host: 'Proxmox host',
      bridge: 'Bridge',
      storage: 'Storage',
      ct: 'LXC container',
      vm: 'Virtual machine',
      svc: 'Service',
    },
    evidence: {
      'Igazolt': 'Proven',
      'Részleges': 'Partial',
      'Hiányzik': 'Missing',
      'Elavult': 'Stale',
    },
    stepState: {
      'kész': 'done',
      'folyamatban': 'in progress',
      'vár': 'waiting',
    },
    riskLevel: {
      'Alacsony': 'Low',
      'Közepes': 'Medium',
      'Magas': 'High',
    },
  },

  common: {
    close: 'Close',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    add: 'Add',
    open: 'Open',
    copy: 'Copy',
    copied: 'Copied',
    yes: 'yes',
    no: 'no',
    none: '—',
    minutes: 'min',
    minutesShort: 'm',
    of: '/',
    required: 'required',
    unknown: 'unknown',
    loading: 'Loading…',
  },

  app: {
    readOnlySurvey: 'Survey: read-only',
    readOnlyHint:
      'The survey issues read calls only. Writing happens solely through the Apply steps, behind an explicit confirmation.',
    runSurvey: 'Run survey',
    minimize: 'Minimise',
    maximize: 'Maximise',
    quit: 'Close',
  },

  theme: {
    group: 'Colour scheme',
    autoShort: 'AUTO',
    auto: 'Follow the system',
    autoNow: (mode: string) => `Follow the system (currently: ${mode})`,
    light: 'Light mode',
    dark: 'Dark mode',
    lightWord: 'light',
    darkWord: 'dark',
  },

  source: {
    heading: 'Data source',
    demo: 'Demo',
    demoDetail: 'bundled sample estate',
    demoTitle: 'Demo estate',
    demoHint: 'The sample the design was built against',
    live: 'Live',
    liveTitle: 'Live survey',
    liveDetail: 'surveyed state',
    lastRun: (when: string) => `Last run: ${when}`,
    neverRan: 'No survey has run yet',
    profiles: 'Connection profiles',
    noProfiles: 'No profile added yet.',
    desktopOnly: 'Managing profiles needs the desktop application.',
    manage: 'Profiles and survey…',
  },

  guided: {
    title: 'Let me walk you through it',
    subtitle: 'Connect, look, and change what is worth changing',
    desktopOnly:
      'This is the browser preview, which can show but not touch a live system. The questions and the plan they produce can be tried here; connecting and writing anything is the desktop application’s job.',
    steps: {
      connect: 'Connect',
      look: 'Look',
      want: 'What you want',
      network: 'Network',
      steps: 'Step by step',
    },

    connectTitle: 'First, a way in',
    connectBody:
      'Nothing can be looked at until this application can reach your equipment. Three things are needed: where it is, who you are, and — once it answers — a look at the certificate it presents.',
    connectAction: 'Set up the connection',
    kindUnifi: 'UniFi controller',
    kindProxmox: 'Proxmox server',
    fieldAddress: 'Its address',
    fieldAddressHint: (kind: string): string =>
      kind === 'unifi'
        ? 'The address you open the controller on. Usually the gateway itself.'
        : 'The address of the Proxmox machine. Port 8006 is added for you.',
    fieldUser: 'User name',
    fieldUserHint: (kind: string): string =>
      kind === 'unifi'
        ? 'A read-only account is enough to look; writing needs one allowed to change settings.'
        : 'An API token id, in the form user@pam!tokenname. PVEAuditor is enough to look.',
    fieldPassword: 'Password',
    fieldPasswordHint: (kind: string): string =>
      kind === 'unifi' ? '' : 'The token’s secret, the one shown once when it was created.',
    connecting: 'Connecting…',
    connectAdvanced: 'I would rather set it up in detail',
    secretFailed: 'The password could not be stored. Nothing was saved.',
    unreachable:
      'That address did not answer. Check it, and that this machine can reach it on the network.',
    secretNote:
      'The password goes straight into the operating system’s own credential store. This application never keeps it and cannot read it back.',

    certTitle: 'Is this your machine?',
    certBody:
      'The machine presented this certificate. Nobody can tell from here whether it is really yours, so compare it against what the machine itself shows — in the controller’s settings, or on its console. Accepting it means everything afterwards must present the same one, and a change will be reported rather than waved through.',
    certAccept: 'Yes, that is mine',
    sshOffer: 'I also have shell access to this machine',
    sshWhy:
      'Optional, and worth it. With it this can read the rules the gateway is really holding rather than the ones it was told to hold — and rules that block something can only be written when that reading exists.',
    sshUser: 'Shell user name',
    sshUserHint: (host: string): string => `Used to log in to ${host} over SSH, on the usual port.`,
    sshPassword: 'Shell password',
    sshUnreachable:
      'The machine did not answer over SSH. The rest is set up and works; shell access can be added later in the detailed view.',

    hostTitle: 'And the machine itself?',
    hostBody:
      'SSH identifies a machine by a key rather than a certificate, and this is the key it offered. Compare it with what the machine reports about itself — `ssh-keygen -lf` on its host keys, or what its console printed the first time you logged in. Accepting it means a later change of key stops the session instead of being ignored.',

    wizard: {
      step: (n: number, total: number) => `Step ${n} of ${total}`,
      kindLead: 'Which machine are we connecting? If you have both, start with UniFi; the other one is added the same way afterwards.',
      kindUnifiHint: 'The router or Cloud Key UniFi runs on. Through it we see the network.',
      kindProxmoxHint: 'The server the virtual machines run (or will run) on.',
      addressTitle: (kind: string) => `Where is your ${kind}?`,
      check: 'See whether it answers',
      checking: 'Checking…',
      reachUp: (host: string, ms: number) => `${host} answers (${ms} ms). On to signing in.`,
      reachDown: (message: string) => `Nothing answered at this address${message ? ` (${message})` : ''}.`,
      reachDownHint: (kind: string): string =>
        kind === 'unifi'
          ? 'Try it: does UniFi open in a browser at this address? If it does, type here what the browser’s address bar shows.'
          : 'Try it: does https://address:8006 open in a browser? If the server is not ready yet, finish installing it first.',
      reachPreview: 'The preview cannot reach machines, so it cannot check whether this one answers.',
      continueAnyway: 'Go on anyway',
      back: 'Back',
      loginTitle: (kind: string) => `Signing in: ${kind}`,
      unifiLogin:
        'This needs a local UniFi account, not your ui.com sign-in. In UniFi: Settings → Admins & Users → Add, “Restrict to local access only”. A read-only role is enough for looking.',
      tokenLead:
        'Proxmox lets us in with an API token. Think of it as a separate key just for this application: you can revoke it any time, and your password is never needed for it.',
      tokenHowShow: 'How do I make a token? (2 minutes)',
      tokenHowHide: 'Hide',
      tokenHow: (host: string) => [
        `Open https://${host}:8006 in a browser and sign in as root.`,
        'On the left: Datacenter → Permissions → API Tokens → Add.',
        'User: root@pam, Token ID: network-assister. Leave “Privilege Separation” ticked. → Add.',
        'Copy the “Secret” it shows now: it is never shown again.',
        'Datacenter → Permissions → Add → API Token Permission. Path: /, API Token: root@pam!network-assister, Role: PVEAuditor. → Add. That lets it read and nothing more.',
        'Here: the ID is root@pam!network-assister, and the secret is what you copied.',
      ],
      tokenId: 'Token ID',
      tokenSecret: 'Token secret',
      sshProxmoxOffer: 'Run the plan’s commands from here too (SSH)',
      sshProxmoxWhy:
        'That way the steps that set the server up can be run from here. Each one is shown first and only starts once you approve it. Without it, you type the commands on the server yourself.',
      sshProxmoxPasswordHint: 'The root password you chose when installing Proxmox.',
      doneTitle: (kind: string) => `Done: ${kind} connected`,
      doneBody:
        'The machine is in, and its certificate accepted. Run the survey now and the plan takes into account what it finds on it.',
      doneAction: 'All right',
      connectServer: 'Connect the server',
      addMachine: 'Add a machine step by step',
    },

    lookTitle: 'Now let us see what is there',
    lookBody:
      'Everything this reads is a read. Nothing changes, nothing is written, and what comes back is what your equipment says about itself rather than what it was once configured to be.',
    lookAction: 'Look at my network',
    looking: 'Looking…',

    prepareTitle: 'Getting ready',
    prepareBody:
      'Taking a backup of the controller and working out what would change. Both are needed before anything else, and neither of them changes anything.',

    confirmTitle: 'Here is what I would do',
    confirmBody: 'If that sounds right, one button does all of it. If it does not, nothing happens.',
    nothingToDo:
      'Nothing needs changing: what you have already matches what this would set up. That is the good outcome.',
    willCreate: (n: number) => `${n} things would be created that are not there yet.`,
    willUpdate: (n: number) => `${n} things would be adjusted.`,
    alreadyRight: (n: number) => `${n} things are already right and would be left alone.`,
    elsewhere: (n: number) => `${n} are already provided by something else and are left alone.`,
    refused: (n: number) =>
      `${n} are being held back on purpose — they could cut off the connection this is running over, so they are yours to do by hand.`,
    backupTaken: 'A backup of the controller has been taken and saved.',
    applyAction: (n: number) => `Do it (${n})`,
    applying: 'Doing it…',
    seeDetail: 'Show me the detail',
    heldBack:
      'Some of it cannot go ahead as it stands. The detail view says which and why.',

    doneTitle: 'Done',
    doneBody: (applied: number, failed: number) =>
      failed > 0
        ? `${applied} changes went through and ${failed} did not. The run stopped at the first failure, and everything before it can be put back.`
        : `${applied} changes went through. Nothing was left half-finished.`,
    undo: 'Put it back',

    networkLead:
      'This is the first part of the plan, the network: the networks and port profiles are written to the controller by this application itself. The rest comes after, one step at a time.',
    continueToSteps: 'On to the other steps',
    skipNetwork: 'Skip this for now and go on',

    want: {
      title: 'What do you want?',
      lead: 'A few questions about your home, with no networking vocabulary. The plan is put together from your answers, and what the survey has already seen — your Wi-Fi names, your address range, your server’s storage — is filled in rather than asked. What it turns into is shown alongside as you go.',
      leadNoSurvey:
        'A few questions about your home, with no networking vocabulary. This preview cannot see your network, so everything starts from the usual defaults.',
      homesTitle: 'Who uses the network?',
      homesOne: 'One family, one household',
      homesOneHint:
        'Everybody sees the shared devices. Smart devices and guests still get networks of their own.',
      homesSeveral: 'Several families or flats',
      homesSeveralHint:
        'They cannot see each other’s computers, printers or televisions: every household gets its own network and its own Wi-Fi password.',
      homeNamesLabel: 'The households’ names',
      homeNamesHint:
        'How they appear in the plan and in the list of Wi-Fi passwords. “Ground floor”, “Upstairs”, “Grandma’s”, for instance.',
      addHome: '+ one more household',
      removeHome: 'Remove',
      houseTitle: 'What else is in the house?',
      cameras: 'Security cameras',
      camerasHint:
        'They get a closed network of their own: the cameras never reach the internet, and the households cannot reach them directly.',
      cameraCount: 'How many cameras?',
      printer: 'A shared printer',
      printerHint: 'Every household can print to it, and none can see through it to another.',
      serverTitle: 'Do you have a server?',
      serverHint:
        'A Proxmox machine that runs virtual machines — a smart-home hub, say, or a cloud of your own.',
      serverOnlyHint: 'This is the machine you connected to. The network is left as it is.',
      goalTitle: 'What would you like to do?',
      goalServer: 'Add a server to the network I have',
      goalServerHint:
        'Your UniFi network stays as it is. You are only told what to set in UniFi for the server: which port it goes on and the address it gets.',
      goalNetwork: 'Just put the network in order',
      goalNetworkHint: 'Separate networks for households, guests and smart devices. No server.',
      goalBoth: 'Both: the network and the server together',
      goalBothHint: 'The network re-planned, and the server’s machines on networks of their own.',
      serverJoinHint:
        'The server goes onto the network you have now; nothing in UniFi is re-planned. Its address is picked so it clashes with nothing running today.',
      serverExisting: 'Yes, and it is already in use',
      serverExistingHint: 'Its disks are not touched: the new machines go onto the storage it already has.',
      serverNew: 'Yes, and I am building it now',
      serverNewHint:
        'An empty machine: the plan starts by preparing the disks. That erases them — it can only be done by hand, at the machine, and exactly which disk is shown to you first.',
      serverSeen: (name: string) => `The survey saw: ${name}.`,
      servicesTitle: 'What should the server run?',
      services: {
        'home-assistant': {
          label: 'A smart-home hub',
          hint: 'Home Assistant: lights, sensors and heating in one place.',
        },
        adguard: {
          label: 'Ad and malware filtering',
          hint: 'AdGuard Home: for the whole network, on every device, with nothing to set up on them.',
        },
        media: {
          label: 'Films and series at home',
          hint: 'A media server on a network of its own; televisions and phones play from it.',
        },
        nextcloud: {
          label: 'A cloud of your own',
          hint: 'Nextcloud: files, photos, calendars — on your machine rather than somebody else’s.',
        },
        windows: {
          label: 'Windows you can reach from outside',
          hint: 'A Windows virtual machine, reached over VPN.',
        },
      },
      alreadyRunning: (what: string) =>
        `This looks already to be running: ${what}. If that is it, leave it unticked — otherwise a second one is built beside it.`,
      remoteTitle: 'Do you want to reach it from outside?',
      remoteNone: 'No need',
      remoteNoneHint: 'Nothing can be reached from outside.',
      remoteVpn: 'Only me, over VPN',
      remoteVpnHint:
        'The plan keeps a network for it. The VPN server itself is switched on under Settings → VPN in the controller; this application does not write it.',
      remoteTunnel: 'My services too, without opening a port',
      remoteTunnelHint:
        'Cloudflare Tunnel: the connection is made from the inside, so no port is opened on the router. It needs a domain of your own.',
      wifiTitle: 'The Wi-Fi names',
      wifiMain: 'The home Wi-Fi name',
      wifiGuest: 'The guest Wi-Fi name',
      wifiKept: 'This is the one you use now. Keep it and no device has to reconnect.',
      wifiNew: 'Smart devices get a separate name from it, ending in “-IoT”.',

      previewTitle: 'What this turns into',
      previewNetworks: (n: number) => (n === 1 ? '1 network' : `${n} networks`),
      previewNoNetworks: 'The network is not touched: everything stays on the network you have now, as it is.',
      previewWifi: 'Wi-Fi',
      previewMachines: (n: number) => (n === 1 ? '1 machine on the server' : `${n} machines on the server`),
      previewJoin: (host: string, lan: string) =>
        `The server’s address will be ${host}, on the “${lan}” network. In UniFi only what the server needs is set, and the plan shows it step by step.`,
      previewJoinPort: (device: string, idx: number) => `Port ${idx} of ${device} is a good place to plug it in; nothing is on it now.`,
      previewStorageBuild:
        'The plan builds the storage. That erases disks — the step can only be done by hand, at the machine, and exactly which disk is shown to you first.',
      previewStorageExisting: (store: string) =>
        `The new machines go onto the storage already there (${store}); the plan touches no disk.`,
      previewUntouched: 'These are left exactly as they are:',
      previewNoDelete:
        'This application never deletes a network that exists, and takes a backup of the controller before it writes anything.',
      previewPlan: (steps: number, hours: string, auto: number, assisted: number, manual: number) =>
        `${steps} steps, about ${hours} hours of work. ${auto} of them I can do myself, ${assisted} come with the exact values and commands, and ${manual} can only be yours.`,
      previewErrors: 'This needs sorting out before going on:',
      save: 'That is right — make the plan from this',
      saveAgain: 'Save the new answers',
      cancel: 'Cancel, keep what there is',
      adopt: (name: string) => `Carry on with the plan I already have instead: ${name}`,
      editedWarning:
        'The plan has been changed in the detailed view since. Saving these answers loses those changes — the names written onto ports stay.',

      portsTitle: 'Which network should these machines be on?',
      portsHint:
        'The survey saw a machine on each of these ports, on a network the plan has no counterpart for — usually the controller’s default LAN. Say where they belong; until then the plan cannot tell what to set on them.',
      portsPlacedHint:
        'With one household its own network is the natural place, so that is where they are. If one belongs elsewhere — a smart device, say — change it here.',
      portsUnset: '— choose —',
      portName: (device: string, idx: number) => `${device} · port ${idx}`,
      portsPlaced: (n: number) =>
        n === 1
          ? '1 machine now on the default LAN moves to the home network. The port is set by hand in the port-assignment step, with the exact values.'
          : `${n} machines now on the default LAN move to the home network. The ports are set by hand in the port-assignment step, with the exact values.`,

      defaultWifi: 'Home',
      defaultGuestWifi: 'Guest',
      homeDefault: 'Home',
      homeNumbered: (n: number) => `Flat ${n}`,
      blueprintName: 'My home',
      blueprintDescription:
        'Made from the answers given on the guided path. Every value can be edited in the detailed view.',
    },

    joinAuto: {
      title: 'I can do this for you',
      lead: 'I take a backup of the controller first, then show you exactly what would change. Nothing is written until you say yes, and one click undoes it.',
      prepare: 'Show me what would change',
      preparing: 'Backing up and comparing…',
      changesTitle: 'This would change in UniFi:',
      apply: 'Yes, go ahead',
      applying: 'Writing…',
      done: 'Done, it is set in UniFi.',
      failed: 'It could not be finished. Whatever was already written can be undone.',
      undo: 'Undo',
      undone: 'Undone: everything in UniFi is as it was before.',
      already: 'UniFi already has exactly this; nothing to do.',
      held: 'I will not write this now:',
      noController: 'This needs a UniFi connection with an accepted certificate. Add one on the Survey page.',
      surveyAgain: 'Survey again',
      surveying: 'Surveying…',
      partial: 'The missing ones I can set after the next survey.',
      probeChecking: 'Checking whether AdGuard answers…',
      probeDown: (host: string) =>
        `AdGuard (${host}) does not answer on port 53. Until it does, I will not point the network at it: at the next lease renewal nobody would be able to resolve names. Start it, then check again.`,
      probeRetry: 'Check again',
      missing: {
        noSurvey: 'This needs a fresh UniFi survey.',
        noLan: (lan: string) => `The survey has no network called “${lan}”. Survey again, or set it by hand.`,
        noPool: 'The survey did not read the DHCP range. Survey again.',
        noRoom: 'The DHCP range has no room after the server’s address. That has to be settled by hand.',
        serverUnseen: (host: string) =>
          `UniFi does not see the server at ${host} yet. Switch it on, wait a minute, and survey again.`,
        noIds: 'This survey was taken by an older version and did not read the client ids. Survey again.',
        noServerSurvey: 'The server has not been surveyed, so its machines are looked up by name only. Once the server is connected, another survey is more precise.',
        guestUnseen: (name: string, vmid: number) =>
          `${name} (${vmid}) is not visible in UniFi yet. Start it and survey again.`,
        noAdguard: 'The plan has no AdGuard.',
      },
      field: {
        dhcpd_start: 'DHCP range start',
        dhcpd_stop: 'DHCP range end',
        dhcpd_dns_enabled: 'Hand out own DNS server',
        dhcpd_dns_1: 'DNS server',
        name: 'Name',
        use_fixedip: 'Fixed address',
        fixed_ip: 'The fixed address',
        network_id: 'Network',
      } as Record<string, string>,
      on: 'on',
      off: 'off',
      empty: '(empty)',
    },
    walk: {
      progress: (done: number, total: number) => `${done} of ${total} steps done`,
      remaining: (hours: string) => `about ${hours} hours to go`,
      nowTitle: 'Next up',
      whoTitle: 'Who does it',
      whereTitle: 'Where',
      who: {
        unifiApp:
          'I can do this for you in UniFi: I take a backup first, show you what changes, and write only once you say yes. You can also do it by hand with the values below.',
        read: 'This is reading: go through it, and mark it done if it is right.',
        applier:
          'This application writes it to the controller, in the Network step, after a backup and a dry run. If you skipped it there, the Run tab of the detailed view does the same — or set it in the controller with the values below.',
        run: (host: string) =>
          `I can run its commands from here, on ${host}. Each one is shown to you first, and none starts without your say-so.`,
        copy: 'Its commands are run on the machine: copy them from here. Give the machine SSH access too and they can be run from here.',
        ui: 'This is set in the UniFi controller’s interface, with the exact values given below.',
        console:
          'This needs you at the machine: the change can cut the very connection you would be working over. Copy the commands from here.',
        manual:
          'This is yours alone, by hand — the application deliberately does not run it. Slowly, with the checks before it.',
      },
      where: {
        unifi: 'in the UniFi controller',
        proxmox: 'on the Proxmox machine',
        docker: 'on the Docker machine',
        kubernetes: 'on the cluster',
        host: 'at the machine, or on paper',
      },
      blocked: 'This needs these first:',
      goTo: 'Go there',
      doneNext: 'Done, next one',
      notDone: 'Not done after all',
      next: 'Next',
      skip: 'Skip for now',
      allTitle: 'The whole plan',
      showAll: 'Show all of it',
      hideAll: 'Hide',
      status: { done: 'done', stale: 'changed', blocked: 'waiting', open: 'to do' },
      finishedTitle: 'The whole plan is done',
      finishedBody:
        'Every step is behind you. Now is a good time to survey the network once more: that shows whether it really stands the way it was planned — not only that the ticks are in place.',
      surveyAgain: 'Survey it again',
      editAnswers: 'Change my answers',
      sshHint:
        'The server’s commands can be run from here too, once SSH access to the Proxmox machine is added in the Survey view.',
    },

    footnote:
      'Everything here is the same machinery the other views use, in the order it is meant to happen. Nothing is written without a backup taken first, nothing is written that this could not read back afterwards, and anything that could cut off your own connection is refused rather than attempted.',
  },

  nav: {
    guided: ['Guided', 'setup'],
    overview: ['Overview'],
    topology: ['Topology', '& policy'],
    survey: ['Survey'],
    advice: ['Advice'],
    backup: ['Backup &', 'recovery'],
    planner: ['Deployment', 'planner'],
    ssh: ['SSH', 'operations'],
    kb: ['Knowledge'],
    settings: ['Settings'],
    advanced: ['Expert', 'tools'],
    simple: ['Simple', 'view'],
    advancedHint: 'Show the expert tools (survey, planner, SSH, advice, knowledge base)',
    simpleHint: 'Show only the guided setup, overview, topology and backups',
    label: 'Main navigation',
  },

  status: {
    readOnlySession: 'Read-only session',
    liveSurvey: 'Live survey',
    demoData: 'Demo data',
    demoNote: 'The state shown does not come from a live measurement',
    lastSurvey: (when: string, risks: number) => `Last survey: ${when} · ${risks} open risks`,
    unverifiedRules: (n: number) => `${n} unverified rules`,
    secrets: 'Secrets: Windows Credential Manager',
  },

  topology: {
    ports: 'Ports',
    portUp: 'Up',
    portDown: 'No link',
    portUplink: 'Uplink',
    portProfile: 'Profile',
    portNative: 'Native',
    portAll: '← All ports',
    portForwardLabel: 'Forwards',
    portForward: {
      all: 'every VLAN',
      native: 'one network',
      customize: 'selected VLANs',
      disabled: 'disabled',
    },
    portUplinkRole: 'uplink',
    portNoProfile: 'no profile on the port',
    portUnnamed: 'Unnamed port',
    portNoLldp: 'the far end does not announce itself (no LLDP)',
    portVlanUnknown: 'VLAN pass-through not surveyed',
    portSpeed: 'Port speed',
    speeds: {
      speed10g: '10 G',
      speed2g5: '2.5–5 G',
      speed1g: '1 G',
      speed100m: '100 M',
      speed10m: '10 M',
    },
    tabMap: 'Topology',
    tabPolicy: 'Policy & firewall',
    search: 'Device, IP or service…',
    legend: 'Legend',
    surveyed: 'Measured',
    estimated: 'Inferred',
    logical: 'Logical',
    broken: 'Broken',
    bidirectional: 'Two-way traffic',
    unidirectional: 'One-way traffic',
    blocked: 'No path',
    state: 'State',
    online: 'online',
    warnings: 'warnings',
    errors: 'errors',
    unknown: 'unknown',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fit: 'Fit',
    resetLayout: 'Automatic',
    familyName: {
      internet: 'Internet',
      unifi: 'UniFi network',
      proxmox: 'Proxmox',
    },
    focusFamily: (name: string) => `Fit ${name} in the view`,
    showEstate: 'Back to the whole estate',
    zonesToggle: 'Zones',
    zonesHint: 'Outline the cards that belong to the same zone.',
    zoneName: {
      WAN: 'WAN',
      Mgmt: 'Management',
      IoT: 'IoT',
      Servers: 'Servers',
    },
    arrangedBy: (n: number) =>
      n === 1
        ? '1 device placed by hand — put the automatic layout back'
        : `${n} devices placed by hand — put the automatic layout back`,
  },

  inspector: {
    tabs: {
      overview: 'Overview',
      services: 'Services',
      conns: 'Connections',
      fw: 'Firewall & policy',
      kb: 'Knowledge',
      cfg: 'Configure',
    },
    facts: 'Device details',
    load: 'Load',
    warnings: 'Warnings',
    noServices:
      'No service was measured on this device. The survey uses read-only calls, so local processes are not visible.',
    connectionsNote:
      'Inferred connections are conclusions drawn from other data. Before any change, the application asks for a measurement first.',
    range: 'Range',
    isolation: 'Isolation',
    affectedRules: 'Affected rules',
    kbNote: 'Guides tied to the measured state of the selected device.',
    safeOrder: 'Safe order',
    referenceCommands: 'Reference commands',
    wanZone: 'WAN zone',
    publicUplink: 'public uplink',
    outbound: 'Outbound',
    bothWays: 'Both ways',
    closed: 'Closed',
    outboundOnly: 'Outbound only',
    inboundOnly: 'Inbound only',
  },

  policy: {
    heading: 'VLAN zones and isolation',
    summary: (zones: number, rules: number, verified: number) =>
      `${zones} zones · ${rules} rules · ${verified} confirmed in the loaded ruleset`,
    summaryNoLive: (zones: number, rules: number) =>
      `${zones} zones · ${rules} rules · the gateway's loaded ruleset could not be read, so none are confirmed`,
    tabZones: 'Zones',
    tabMatrix: 'Matrix',
    filter: 'Filter by zone, port…',
    noMatch: 'No rule matches the filter.',
    noSignals: 'The survey found no security signals.',
    matrix: 'Zone matrix',
    matrixNoteDemo:
      'Row: source · column: destination. A dashed cell (unverified) cannot be confirmed by a survey.',
    matrixNoteLive:
      'The survey reads configuration, not traffic. Reachability between zones therefore stays “unverified” until a measurement proves it.',
    matrixNoteMeasured: (decided: number, bothFamilies: boolean) =>
      `${decided} cells are decided by the ruleset actually loaded on the gateway, not by the controller's configuration. ${
        bothFamilies
          ? 'Both the IPv4 and the IPv6 table were read and compared: where the two differ, the cell is limited.'
          : 'IPv4 only — the IPv6 table could not be read, so traffic passing over it is not shown here.'
      } A dashed cell is a network the ruleset never placed in a zone.`,
    isolatedFully: 'Fully isolated',
    isolatedPartly: 'Partial',
    isolatedNone: 'Unrestricted',
    rules: 'Firewall rules',
    rulesNote:
      'Grouped by source zone — the gateway dispatches on this too, one chain per source. “Measured” means the rule was found in the loaded ruleset.',
    groupSummary: (rules: number, targets: number, blocked: number) =>
      `${rules} rules · ${targets} targets · ${blocked} block`,
    groupVerified: (n: number) => `${n} confirmed`,
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    signals: 'Security signals',
    colSource: 'Source',
    colTarget: 'Destination',
    colPort: 'Port',
    colAction: 'Action',
    colEvidence: 'Evidence',
    colChecked: 'Checked',
    allow: 'Allow',
    block: 'Block',
    limited: 'Limited',
    unverified: 'Unverified',
    ssid: 'SSID',
    devices: 'Devices',
    notMeasured: 'Not measured',
  },

  overview: {
    title: 'Infrastructure overview',
    subtitleLive: (when: string) =>
      `Combined picture of the surveyed Proxmox VE and UniFi Network state · last run ${when}`,
    subtitleDemo: 'Demo data: the state shown does not come from a live measurement',
    profileCount: (n: number) => `read-only · ${n} profiles`,
    risks: 'Deviations and risks',
    openAdvice: 'Open advice',
    noRisks:
      'The survey found no deviation. That does not mean the segmentation is proven — only traffic measurement can confirm that rules take effect.',
    capacity: 'Capacity',
    noCapacity:
      'This panel needs a Proxmox survey: capacity comes from the nodes’ stores and memory.',
    sources: 'Survey sources',
  },

  mcp: {
    title: 'Connect an AI assistant (MCP)',
    open: 'Set up',
    close: 'Close',
    intro:
      'Through MCP an AI assistant (Claude Code or Claude Desktop) can ask the controller directly: which device is offline, who is on the guest network, what a firewall rule does. The app does not run it; it only puts the settings together from this profile.',
    server: (version: string) =>
      `Server: unifi-network-mcp ${version}. A community project, not published by Ubiquiti; it talks to your console directly, not through the cloud.`,
    source: 'Source and documentation',
    blocked: {
      notUnifi: 'This server reads UniFi Network controllers only.',
      noCertificate:
        'Accept this profile’s certificate first. The assistant is pinned to that certificate; without it, it could only connect unverified, and that is not something we set up.',
      noAddress: 'The host and port cannot be read from the profile’s address.',
      noUsername: 'Enter the local account’s name below.',
    },
    pinned: (fp: string) => `Certificate pinned: ${fp}`,
    stepAccess: 'What the assistant may do',
    accessRead: 'Read only',
    accessReadHint: 'It can look, but change nothing.',
    accessConfirm: 'Changes with confirmation',
    accessConfirmHint:
      'It can create and change things (a VLAN, a port profile, a firewall rule), but every change is shown first and carried out only once you approve it.',
    deleteNever:
      'It cannot delete, block or reboot in either mode: none of those is undone by the next step, so they are switched off on the server.',
    stepAccount: 'A local account on the controller',
    accountHint:
      'It needs a local administrator account in UniFi, without two-factor sign-in — not your Ubiquiti (SSO) account. Give it an account of its own, for example “ai-assistant”, so it can be switched off at any time.',
    apiKeyNote:
      'This profile reads with an API key. A key is not enough to change anything; that needs the local account above.',
    username: 'Local account name',
    stepUv: 'Install uv',
    uvFound: (path: string) => `Found: ${path}`,
    uvMissing:
      'uv is not installed. It runs the server and fetches the Python version it needs by itself. One command installs it, in PowerShell:',
    uvRecheck: 'Look again',
    stepPassword: 'The password, in a file only your account can read',
    passwordHint:
      'Run this line in your own PowerShell. It asks for the password without showing it, writes it to a file, and makes the file readable by your Windows account only. The app never sees the password.',
    passwordPrompt: 'Password of the UniFi local account',
    passwordFile: 'Password file',
    stepClient: 'Connect it to the assistant',
    claudeCode: 'Claude Code',
    claudeDesktop: 'Claude Desktop',
    codeHint:
      'In Claude Code, enter these two commands one after the other. After the install a settings window opens; these go in its fields:',
    field: 'Field',
    value: 'Value',
    desktopHint: (path: string) =>
      `Put this block in Claude Desktop’s settings file (${path}). If the file does not exist yet, this is all of it; if it already has “mcpServers”, copy only the “unifi-network” part across.`,
    restart: 'Then restart the assistant so it loads the server.',
    stepTry: 'Try it',
    tryHint: 'Ask it something harmless, for example:',
    tryPrompts: [
      'Which devices are on my UniFi network, and is any of them offline?',
      'Which client is on the guest network?',
      'Look over my firewall rules: are any of them conflicting or redundant?',
    ],
    copy: 'Copy',
  },
  survey: {
    title: 'Survey',
    subtitle:
      'Through saved connection profiles, using read-only calls exclusively. The application changes nothing during a survey.',
    desktopOnlyTitle:
      'A live survey needs the desktop application: certificate verification and authentication run on the native side.',
    desktopOnlyBody:
      'The browser build shows demo data. Start the application with npm run tauri:dev to add a connection profile and run a survey.',
    liveData: 'Live data',
    demoData: 'Demo data',
    switchToDemo: 'Switch to demo',
    switchToLive: 'Switch to live',
    profiles: 'Connection profiles',
    noProfiles:
      'No profile yet. Add one below, accept its certificate, then provide the secret.',
    newProfile: 'New profile',
    system: 'System',
    name: 'Name',
    address: 'Address',
    addressHint: (example: string) => `The server root only, for example ${example}`,
    tokenId: 'Token id',
    username: 'Username',
    site: 'Site',
    siteHint: 'Left empty, the “default” site is used.',
    addProfile: 'Add profile',
    fetchCert: 'Fetch certificate',
    recheckCert: 'Re-check certificate',
    checking: 'Checking…',
    setSecret: 'Provide secret',
    certPinned: (fp: string) => `pinned: ${fp}`,
    certNotAccepted: 'certificate not accepted',
    certAccept: 'It matches, accept',
    secretProxmox: 'API token secret',
    secretUnifi: 'Password or API key',
    secretHintProxmox: 'The token secret. A read-only role (PVEAuditor) is enough.',
    secretHintUnifi: 'The account password, or the API key when the username is empty.',
    userHintProxmox: 'API token id, for example root@pam!survey',
    userHintUnifi: 'Local username. Leave empty to use an API key.',
    saveSecret: 'Save to Credential Manager',
    start: 'Start survey',
    startWith: (n: number) => `Start survey (${n} profiles)`,
    running: 'Survey running…',
    startHint:
      'The run uses GET calls only. Every request expects the pinned certificate; if it changed, the connection fails rather than asking.',
    discard: 'Discard results',
    exportName: 'survey',
    exportSnapshot: 'Save to a file',
    importSnapshot: 'Load from a file',
    portableNote:
      'The file holds measurements only — a credential never enters a survey. So it can be carried to another machine, or sent to whoever needs to look at it.',
    reportName: 'survey-report',
    exportReport: 'Export report',
    log: 'Log',
    lastLog: 'Last run log',
    neverRan: 'No survey has run yet.',
    successful: 'Successful',
    partial: 'Partial',
    result: 'Result',
    provenanceNote:
      'The survey reads configuration, not traffic. Firewall rules therefore appear as “unverified” and must not be used as the basis of an automatic decision.',
    profileAdded: (label: string) =>
      `“${label}” added. Check the certificate, then provide the secret.`,
    certAccepted: (label: string) =>
      `The certificate for “${label}” is pinned. If it changes, the connection fails.`,
    secretStored: (label: string) =>
      `The secret for “${label}” went into the Windows Credential Manager.`,
    partialRun: (errors: string) => `The survey ran only partially: ${errors}`,
    reachCheck: 'Check reachability',
    reachCheckAll: 'Check all',
    reachNote:
      'The check connects to the port the survey itself uses and drops the connection at once. It is not an ICMP ping: a ping answers even when Proxmox or the controller is stopped.',
    reachUp: (ms: number) => `answering · ${ms} ms`,
    reachDown: 'not answering',
    reachUnchecked: 'reachability not checked',
    reachIncomplete: 'no address given',
    reachAt: (time: string) => `checked at ${time}`,
    reachApi: 'API',
    reachSsh: 'SSH',
    allDown: (labels: string) =>
      `The survey did not start: none of the chosen systems answered (${labels}). Check that the machine is switched on and the address is right.`,
    someDown: (labels: string) =>
      `Skipped because it is not answering: ${labels}. The other systems were surveyed.`,

    addSsh: 'Add SSH access',
    editSsh: 'Edit SSH access',
    removeSsh: 'Remove SSH access',
    sshSaved: (label: string) => `${label}: SSH access saved`,
    sshRemoved: (label: string) => `${label}: SSH access removed, along with its secret`,
    sshHostChanged:
      'The address changed, so the pinned host key is dropped. After saving you have to fetch and accept it again — a different host is a different trust decision.',
    sshSection: 'SSH access to this system',
    sshSectionHint:
      'The same machine, a different route. Switch it on and it appears under SSH operations too, with no separate profile.',
    fetchHostKey: 'Fetch the host key',
    recheckHostKey: 'Re-check the host key',
    hostKeyAccept: 'Accept the host key',
    hostKeyPinned: 'Host key pinned',
    hostKeyNotAccepted: 'Host key not accepted',
    setSshSecret: 'Set the SSH secret',
    sshHost: 'Host name or IP',
    sshHostHint: 'No scheme and no port, for example 10.0.1.10.',
    sshPort: 'Port',
    sshAuth: 'Authentication',
    sshAuthHint:
      'The password or key goes into the Windows Credential Manager, not into the app’s database.',
    sshAuthPassword: 'Password',
    sshAuthKey: 'Private key',
    sshFlavour: 'What is on the other end',
    sshFlavourHint: 'This decides which commands the catalogue offers.',
    sshFlavourOther: 'Other Linux',
    userHintSsh: 'The one you would log in with by hand, for example root.',
    secretSshPassword: 'SSH password',
    secretHintSshPassword:
      'Goes into the Credential Manager; the application never reads one back into the interface.',
    secretSshKey: 'Private key (PEM)',
    secretHintSshKey:
      'Paste the whole key, BEGIN and END lines included. It goes into the Credential Manager.',
    counts: {
      devices: 'Devices',
      networks: 'Networks',
      ssids: 'SSIDs',
      rules: 'Rules',
      clients: 'Clients',
      guests: 'VM / LXC',
      storages: 'Storage',
    },
  },

  advice: {
    title: 'Advice',
    subtitle: (open: number) => `${open} open · ranked by the survey`,
    impact: 'Expected effect',
    risk: 'Risk',
    duration: 'Time needed',
    why: 'Why this is advised',
    plan: 'Change plan',
    noAuto: 'No step runs automatically',
    prepare: 'Prepare the plan',
    exportChecklist: 'Export checklist',
    preparedHint: 'Plan copied',
    exportName: 'change-plan',
    exportHeading: 'Change plan',
    exportGenerated: (when: string) => `Generated: ${when}`,
    exportSource: (when: string) => `Source: measurements from the survey of ${when}`,
    exportDemoSource: 'Source: sample data set — not a real survey',
    empty: 'No change is advised',
    emptyBody:
      'The survey found nothing that a change plan could be attached to. Existing risks are listed in the overview.',
    demoNotice:
      'Sample data set: these are not about your systems. Run a survey for real advice.',
  },

  /*
   * Copy for the derived recommendations.
   *
   * Every rule here is triggered by something the survey measured, and the
   * wording says what was measured rather than what is assumed. Where a number
   * appears it comes from the snapshot — that is why these are functions.
   */
  /*
   * Wording for the comparison of two surveys.
   *
   * Each line says what moved, and the measurement behind it is shown beside
   * it rather than described — "1000 → 100 Mb/s" carries more than any
   * sentence about a port having slowed down.
   */
  /** The document language attribute of the exported report. */
  reportLang: 'en',

  /*
   * The survey as a handed-over document.
   *
   * Written to be read by someone who has never seen this application — a
   * colleague, a client, or the same person in a year — so nothing here relies
   * on the interface being open beside it.
   */
  report: {
    title: 'Survey report',
    subtitle: (when: string) => `Measured state · ${when}`,
    subtitleDemo: 'Sample data set — not a real survey',
    demoWarning:
      'This report was produced from the sample data set, not from real systems. None of its findings describe an existing network.',
    findings: 'Findings',
    noFindings:
      'The survey found nothing amiss. That does not make the segmentation proven — only a traffic measurement can show that the rules take effect.',
    capacity: 'Capacity',
    backups: 'Backups',
    noBackups: 'The survey found no backup jobs.',
    backupsUnreadable:
      'The survey could not read the backup jobs: the cluster refused to list them, which a read-only token can legitimately be denied. Whether any job exists is therefore unknown, not answered.',
    backupSummary: (covered: number, total: number, missing: number) =>
      `Of ${total} guests, ${covered} have a backup file behind them and ${missing} do not. Coverage follows from the files found, not from the jobs scheduled.`,
    backupsUnverifiable:
      'No store reports a verification result, so the usability of the backups is not proven.',
    devices: 'Devices',
    rules: 'Firewall rules',
    noRules: 'The survey read no firewall rules.',
    sources: 'Survey log',
    problems: 'What could not be read',
    colSeverity: 'Severity',
    colWhat: 'What',
    colWhere: 'Where',
    colDetail: 'Detail',
    colValue: 'Value',
    colUsed: 'Used',
    colJob: 'Job',
    colTarget: 'Target',
    colEvidence: 'Evidence',
    colName: 'Name',
    colState: 'State',
    colAction: 'Action',
    colSource: 'Source',
    colVerified: 'Verified',
    colPort: 'Port',
    colTime: 'Time',
    footer: (when: string) =>
      `Produced by Ultimate Network Assister · ${when} · The report states only what the survey measured.`,
  },

  diff: {
    title: 'Changes',
    subtitle: (when: string) => `Against the survey of ${when}`,
    pick: 'Compare with:',
    none: 'Nothing differs between the two surveys.',
    noneBody:
      'That does not mean nothing happened — only that whatever both surveys measured came back the same.',
    onlyOne: 'Only one survey so far',
    onlyOneBody:
      'Comparing needs two runs. After the next survey this panel will show what moved.',
    countLabel: (n: number) => (n === 1 ? '1 change' : `${n} changes`),
    capped: (n: number) => `${n} further changes are not listed.`,
    port: 'port',
    free: 'free',

    unifiOneSided: 'The UniFi side appears in only one of the surveys, so it was not compared.',
    wanOneSided:
      'Only one of the surveys measured the WAN, so the way out was not compared. Surveys taken before the application collected it have no such reading.',
    proxmoxOneSided: 'The Proxmox side appears in only one of the surveys, so it was not compared.',

    deviceAppeared: 'New device appeared',
    deviceGone: 'Gone from the controller',
    deviceLost: 'Became unreachable',
    deviceBack: 'Reachable again',
    firmwareChanged: 'Firmware changed',
    addressChanged: 'Address changed',

    wanAppeared: 'New way out',
    wanGone: 'The way out is no longer reported',
    wanLost: 'The link stopped carrying traffic',
    wanBack: 'The link is carrying traffic again',
    wanAddressChanged: 'The public address changed',
    wanIspChanged: 'A different provider is on the line',
    wanKindChanged: 'The address is obtained differently',
    wanGatewayChanged: 'The next hop changed',
    wanDnsChanged: 'The resolvers changed',
    wanSlower: 'The link negotiated slower',
    wanFaster: 'The link negotiated faster',
    wanThroughputDown: 'The measured throughput fell',
    wanThroughputUp: 'The measured throughput rose',

    portDown: 'Port went down',
    portUp: 'Port came up',
    portSlower: 'Port negotiated slower',
    portFaster: 'Port negotiated faster',
    neighbourChanged: 'A different device is at the far end',

    networkAdded: 'New network',
    networkRemoved: 'Network removed',
    vlanChanged: 'VLAN id changed',
    ssidAdded: 'New SSID',
    ssidRemoved: 'SSID removed',
    ssidOn: 'SSID switched on',
    ssidOff: 'SSID switched off',
    securityChanged: 'Security mode changed',
    ruleAdded: 'New firewall rule',
    ruleRemoved: 'Firewall rule deleted',
    ruleOn: 'Firewall rule switched on',
    ruleOff: 'Firewall rule switched off',
    ruleActionChanged: 'The rule’s action changed',

    guestAdded: 'New guest',
    guestGone: 'Guest gone',
    guestStarted: 'Started',
    guestStopped: 'Stopped',
    storageGrew: 'Store filled up further',
    storageShrank: 'Space freed on the store',
    diskHealthChanged: 'Disk health changed',
    backupLost: 'Backup coverage lost',
    backupGained: 'Backup coverage established',
    bridgeVlanOn: 'Bridge became VLAN-aware',
    bridgeVlanOff: 'Bridge is no longer VLAN-aware',
    bridgeAdded: 'New bridge',
    bridgeRemoved: 'Bridge removed',
    bridgeDown: 'The bridge is no longer up',
    bridgeUp: 'The bridge is up again',
    bridgePortsChanged: 'A different port carries the bridge',
    guestBridgeChanged: 'The guest moved to another bridge',
    guestVlanChanged: 'The guest is on a different VLAN',
    guestNicAdded: 'New interface on the guest',
    guestNicRemoved: 'An interface of the guest is gone',
    guestFirewallOn: 'The Proxmox firewall was switched on for the interface',
    guestFirewallOff: 'The Proxmox firewall was switched off for the interface',
    untagged: 'untagged',
  },

  adviceRules: {
    stepSurvey: 'Survey',
    stepPrecheck: 'Pre-check',
    stepCheckpoint: 'Backup / checkpoint',
    stepExecute: 'Execution',
    stepVerify: 'Verification',
    stepRollback: 'Rollback',
    surveyText: 'The finding comes from measurements taken by the survey, not from an estimate.',
    checkpointHave: (days: number) =>
      `A backup no older than ${days} days exists for this system and can serve as the restore point.`,
    checkpointNone: 'Take a restorable backup of the affected system before starting.',
    minutes: (n: number) => `~${n} min`,
    window: (n: number) => `Window: ${n} min`,

    unprotectedTitle: (n: number) => `Bring ${n} guests under backup`,
    unprotectedWhere: (node: string) => `${node} · vzdump`,
    unprotectedImpact: 'Every guest becomes provably restorable',
    unprotectedWhy: (names: string, total: number, covered: number) =>
      `Of ${total} guests, ${covered} have a backup file behind them; these do not: ${names}. Where there is no file, a restore cannot be proven, even if a scheduled job exists.`,
    unprotectedPrecheckOk: (store: string, free: string) =>
      `Store ${store} accepts backups and has ${free} free.`,
    unprotectedPrecheckNone:
      'No surveyed store reports the "backup" content type. One has to exist first.',
    unprotectedExecute:
      'Add the missing guests to the existing vzdump job, or create a new job covering them.',
    unprotectedVerify: 'After the next run, check that a backup file appeared for each guest.',
    unprotectedRollback:
      'Disable the job. No data is lost: a backup only adds, it never modifies.',

    unverifiedTitle: 'Turn on backup verification',
    unverifiedWhere: (store: string) => `${store} · vzdump`,
    unverifiedImpact: 'Backups become provably usable rather than merely present',
    unverifiedWhy: (files: number, days: number) =>
      `There are ${files} backup files and the newest is ${days} days old, but none carries a verification result. A plain vzdump target does not verify, so the integrity of the files is not proven.`,
    unverifiedPrecheck: 'Confirm a Proxmox Backup Server is reachable, or schedule a manual restore test.',
    unverifiedExecute:
      'Attach a PBS store with a verify job, or run a periodic restore test into an isolated guest.',
    unverifiedVerify: 'The verification result appears in the store content listing.',
    unverifiedRollback: 'The existing backup job is untouched, so there is nothing to roll back.',

    storageTitle: (name: string, pct: number) => `Free up ${name} (${pct}%)`,
    storageImpact: 'Stable write performance and working snapshots',
    storageWhy: (name: string, pct: number, free: string) =>
      `Store ${name} is at ${pct}% with ${free} free. Above 80% write performance degrades measurably, and above 90% snapshots can stall.`,
    storagePrecheck:
      'List the snapshots and old backups on the store, and exclude any still referenced.',
    storageExecute: 'Remove snapshots that are no longer referenced and backups past retention.',
    storageVerify: 'Measure free capacity again with a survey.',
    storageRollback:
      'A deleted snapshot cannot be brought back, so only demonstrably unneeded items may go.',

    offlineTitle: (name: string) => `Bring ${name} back into service`,
    offlineImpact: 'Its clients come back under supervision',
    offlineWhy: (name: string, ip: string) =>
      `${name} (${ip}) is not checking in with the controller. While that holds, neither its state nor the traffic through it can be verified, and the clients behind it are unsupervised.`,
    offlinePrecheck: 'Check power, and the state of the PoE port on the parent device.',
    offlineExecute:
      'Power-cycle the PoE port; if that does not help, inspect on site: cable, power supply, device.',
    offlineVerify: 'The device reappears in the controller; then run a survey.',
    offlineRollback: 'Not applicable: the step is the restoration of the original state.',

    weakWifiTitle: (name: string) => `Strengthen encryption on ${name}`,
    weakWifiImpact: 'Traffic on the network becomes protected',
    weakWifiWhy: (name: string, mode: string) =>
      `SSID ${name} uses security mode "${mode}". Traffic on it can be read, and joining the network is not restricted.`,
    weakWifiPrecheck: 'List the clients using the network: older ones may not support WPA2.',
    weakWifiExecute: 'Switch to WPA2 or WPA3 with a strong passphrase.',
    weakWifiVerify: 'Check that clients reconnect, then run a survey.',
    weakWifiRollback: 'Restore the previous security mode if a critical device drops off.',

    diskTitle: (model: string) => `Prepare to replace ${model}`,
    diskImpact: 'Data loss avoided before the disk fails',
    diskWhy: (model: string, health: string, usedBy: string) =>
      `${model} reports health "${health}" and is currently used by ${usedBy}. A SMART warning precedes failure, but says nothing about how long is left.`,
    diskPrecheck: 'Identify the stores and guests using the disk and check their backups.',
    diskExecute: 'Obtain a replacement, then migrate the data or rebuild the array.',
    diskVerify: 'Measure the array state and SMART values again.',
    diskRollback: 'Keep the original disk until the replacement is proven working.',

    bridgeTitle: (name: string) => `Make ${name} VLAN-aware`,
    bridgeImpact: 'Per-guest VLAN tagging on the host',
    bridgeWhy: (name: string, vlans: number) =>
      `Bridge ${name} is not VLAN-aware while ${vlans} VLANs are configured on the network. Tagging can therefore only happen on the switch side, and per-guest placement is impossible.`,
    bridgePrecheck:
      'Confirm local console or IPMI access, and save the current /etc/network/interfaces.',
    bridgeExecute: 'Switch the bridge to VLAN-aware in one step, then restart networking.',
    bridgeVerify: 'Reach the host and every guest on its own VLAN.',
    bridgeRollback: 'Copy the original interfaces file back from the local console.',

    channelLabel: 'channel',

    airtimeTitle: (device: string, band: string) => `${device}’s ${band} radio is on a busy channel`,
    airtimeImpact: 'Less waiting before transmitting, and Wi-Fi that feels faster',
    airtimeWhy: (band: string, total: number, own: number, clients: number) =>
      `The ${band} radio measures the air as busy ${total}% of the time, ${own}% of which is its own traffic; ${clients} clients are using it. The difference is somebody else's network — the one thing about Wi-Fi that does not show up in your own equipment's statistics, and the thing slowing it down. The radio waits for the channel to clear before every transmission.`,
    airtimePrecheck:
      'Look at what the neighbouring networks occupy in the same band, at more than one time of day.',
    airtimeExecute: 'Set a fixed, quieter channel, narrowing the channel width if that is what it takes.',
    airtimeVerify: 'Measure the utilisation again with a survey, at the same time of day.',
    airtimeRollback: 'Switch automatic channel selection back on.',

    sameChannelTitle: (band: string, channel: string) =>
      `Several access points on the same ${band} channel (${channel})`,
    sameChannelImpact: 'The access points stop taking the air from each other',
    sameChannelWhy: (n: number, band: string, channel: string) =>
      `${n} access points are set to channel ${channel} in the ${band} band. Whether they actually hear each other is not something the application can tell — that needs a measurement on site. If they do, they share the same air and both slow down.`,
    sameChannelPrecheck:
      'Check how far apart the access points are, and how strongly each hears the other.',
    sameChannelExecute:
      'Give them separate channels; on 2.4 GHz only 1, 6 and 11 do not overlap.',
    sameChannelVerify: 'Measure utilisation and client satisfaction again.',
    sameChannelRollback: 'Put the original channel settings back.',

    certTitle: (node: string, days: number) => `${node}’s certificate expires in ${days} days`,
    certExpiredTitle: (node: string) => `${node}’s certificate has expired`,
    certImpact: 'The interface and the API stay reachable without an interruption',
    certWhy: (subject: string, issuer: string, days: number) =>
      days <= 0
        ? `The certificate for “${subject}” (issued by ${issuer}) has expired. Browsers and every API client will report an error, and the survey itself can fail on it.`
        : `The certificate for “${subject}” (issued by ${issuer}) expires in ${days} days. This is the failure nobody notices in time: one morning the interface simply stops loading.`,
    certPrecheck: 'Settle how it will be renewed: ACME, an internal CA, or uploaded by hand.',
    certExecute: 'Renew the certificate and install it on the node.',
    certVerify: 'Check the new expiry date, then run a survey.',
    certRollback: 'Put the previous certificate back if the new one is not accepted.',

    updatesTitle: (n: number) => `${n} package updates pending`,
    updatesImpact: 'Known bugs and vulnerabilities are closed',
    updatesWhy: (total: number, important: number, sample: string) =>
      `${total} packages have a newer version, ${important} of them marked important. For example: ${sample}. An update may replace the kernel, so it needs a window with a restart in it.`,
    updatesPrecheck: 'Confirm the shutdown order for the guests, and that their backups exist.',
    updatesExecute: 'Update in a maintenance window, node by node, with the guests stopped.',
    updatesVerify: 'The node and every guest come back; then run a survey.',
    updatesRollback:
      'A package update cannot be reliably undone — the way back is the backup taken beforehand.',

    slowPortTitle: (device: string, port: number) => `Investigate the speed of ${device} port ${port}`,
    slowPortImpact: 'The link settles at the speed the cabling allows',
    slowPortWhy: (device: string, port: number, speed: number, neighbour: string) =>
      `Port ${port} on ${device} is at ${speed} Mb/s, with ${neighbour} at the far end. That usually points to a damaged pair, a bad connector or an old cable rather than a limit of the device.`,
    slowPortPrecheck: 'Identify the device at the far end and the path the cable takes.',
    slowPortExecute: 'Replace or re-terminate the cable, then power-cycle the port.',
    slowPortVerify: 'Measure the negotiated speed again with a survey.',
    slowPortRollback: 'Not needed: the work is physical only, no configuration changes.',
  },

  backup: {
    title: 'Backup and recovery',
    subtitle: 'Coverage counts as proven only when the last restore test is on record.',
    colJob: 'Backup job',
    colTarget: 'Target',
    colSchedule: 'Schedule',
    colLastRun: 'Last run',
    colRetention: 'Retention',
    colEvidence: 'Evidence',
    restoreTest: 'Restore test',
    noJobs: 'No backup job at all',
    noJobsBody:
      'The cluster has no backup configured. That is not missing evidence, it is a missing backup: after a disk failure or a bad upgrade there is nothing to go back to.',
    jobsUnreadable: 'The backup jobs could not be read',
    jobsUnreadableBody:
      'The cluster refused to list them, which a read-only token can legitimately be denied. So this says nothing about whether a backup exists: there may well be jobs the survey was not shown. The survey log has the /cluster/backup line with the reason; a token carrying the PVEAuditor role on / can read the list.',
    whereToAdd: 'Where a job is added',
    whereToAddBody:
      'Not here: this application reads Proxmox and writes nothing to it. The job is created in the Proxmox interface under Datacenter → Backup → Add — pick the guests, a store that accepts backups, a schedule and a retention. From the next survey on, this view measures the files it leaves behind rather than the schedule itself.',
    whereToAddPath: '/etc/pve/jobs.cfg · Datacenter → Backup → Add',
    whereToAddStore: (name: string, free: string) =>
      `A surveyed store that accepts backups: ${name}, ${free} free. A job can target it.`,
    whereToAddNoStore:
      'No surveyed store reports the “backup” content type. One has to accept backups before a job can target it.',
    coverage: 'Coverage',
    coverageAll: 'Every guest has at least one backup.',
    coverageMissing: (n: number) => `${n} guests have no backup at all.`,
    andMore: (n: number) => `…and ${n} more`,
    liveOnly: 'Coverage can only be computed from a live survey.',
    restoreNotProvable:
      'Proxmox does not record whether a restore was ever tested, so the application cannot vouch for one. A restore that has never been tried is the most common reason a backup turns out to be worthless.',
    stores: 'Backup stores',
    noStores: 'No store is used for backups.',
    noBackupsAtAll: 'No backup exists on any store',
    newestBackup: (n: number) =>
      n === 0 ? 'The newest backup is from today' : `The newest backup is ${n} days old`,
    storeVerifies: 'the store verifies backups',
    storeCannotVerify: 'the store does not verify',
    daysAgo: 'days ago',
    checkpoints: 'Checkpoints',
    conditions: 'Recovery conditions',
    localConsole: 'Local console access proven',
    offsiteFreshness: 'Offsite copy freshness',
    configBackup: 'Configuration backup',
    upToDate: 'up to date',
    days: 'days',
  },

  ssh: {
    title: 'SSH operations',
    subtitle:
      'Authenticated commands bound to a saved profile. Secrets stay in the Windows Credential Manager.',
    hostKeyVerified: 'Host key verified',
    viewFingerprint: 'View fingerprint',
    readOnlyCommands: 'Read-only commands',
    copyCommand: 'Copy command',
    safetyRules: 'Safety rules',

    noProfiles: 'No SSH connection saved',
    noProfilesBody:
      'Add the machine as an SSH profile in the Survey view, accept its host key, and you can run commands on it here.',
    hostKeyPending: 'The host key has not been accepted',
    hostKeyPendingBody:
      'Nothing runs without a pinned key: accept the fingerprint in the Survey view first.',
    catalogue: 'Command catalogue',
    commandLabel: 'Command to run',
    commandHint: 'Pick one from the catalogue, or type your own.',
    runButton: 'Run',
    runningNow: 'Running…',
    clearance: {
      readOnly: 'Reads only',
      mutating: 'Changes something',
      forbidden: 'Will not run',
    },
    clearanceReadOnlyNote: 'The command only reads; it can run.',
    clearanceMutatingNote:
      'This command changes something. Read it, and tick the box to say this is what you want to run.',
    clearanceForbiddenNote:
      'Destructive command: the application never runs it. Copy it and run it at a console, where you can see what you are doing.',
    confirmLabel: 'I have read it and want to run this command',
    output: 'Output',
    stderr: 'Error output',
    exitStatus: 'Exit code',
    executed: 'Actually executed',
    duration: 'Duration',
    truncatedNote: 'Output truncated: it hit the size or time limit.',
    noOutput: 'The command printed nothing.',
    history: 'Runs',
    clearHistory: 'Clear the list',
    emptyHistory: 'No command has run in this session yet.',
    groups: {
      inventory: 'Inventory',
      network: 'Network',
      storage: 'Storage',
      services: 'Services',
      maintenance: 'Maintenance',
    },
  },

  kb: {
    title: 'Knowledge base',
    subtitle: 'Guides tied to the surveyed state',
    referenceCommands: 'Reference commands',
  },

  settings: {
    title: 'Settings',
    appearance: 'Appearance',
    colorScheme: 'Colour scheme',
    colorSchemeHint: 'Follow the system, or pin light and dark',
    language: 'Language',
    languageHint: 'Language of the interface and the knowledge base',
    languageAuto: 'Follow the system',
    security: 'Security',
    forceReadOnly: 'Enforce read-only mode',
    forceReadOnlyHint: 'A changing call needs an explicit approval',
    hostKeyRequired: 'Host key verification required',
    hostKeyRequiredHint: 'On a mismatch the SSH connection is dropped',
    secretStorage: 'Secret storage',
    secretStorageHint: 'The application stores no password in its own database',
    dataHandling: 'Data handling',
    telemetry: 'Telemetry',
    telemetryHint: 'No outbound data',
    surveyStorage: 'Survey data storage',
    surveyStorageHint: 'Local database with encrypted profile references',
    on: 'On',
    off: 'Off',
  },

  blueprint: {
    title: 'Blueprints',
    subtitle: 'Parameterised target states that produce a plan and a handbook',
    starterName: 'Home estate',
    starterDescription:
      'Three households fully shut off from each other, with a shared printer and shared services, on one Proxmox host. It starts from the target state of the existing handbook.',
    copyOf: (name: string) => `${name} – copy`,
    unknownPreset: (id: string) => `Unknown preset in the file: ${id}`,
    newFromPreset: 'New blueprint from a preset…',
    loadFromFile: 'Load blueprint from file',
    exportGuide: 'Export handbook',
    saveBlueprint: 'Save blueprint',
    duplicate: 'Duplicate',
    tabs: {
      modules: 'Modules',
      params: 'Parameters',
      ports: 'Ports',
      target: 'Target state',
      plan: 'Plan',
      apply: 'Run',
    },
    modulesNote:
      'Turning a module off removes its networks, rules and machines from the target state, and its steps disappear from the plan too. Required modules form the backbone of the system and cannot be turned off.',
    prerequisite: 'Prerequisite',
    dropsWhenOff: 'Turning this off also drops',
    groups: {
      overview: 'Overview',
      network: 'Network & UniFi',
      server: 'Server & infrastructure',
      services: 'Services',
      ops: 'Operations',
    },
    risk: {
      low: 'low',
      medium: 'medium',
      high: 'high',
    },
    targets: {
      unifi: 'UniFi Network',
      proxmox: 'Proxmox VE',
      docker: 'Docker',
      kubernetes: 'Kubernetes',
      host: 'Operating system',
    },
    capability: {
      destructiveStorage:
        'Destructive storage operation: the application prepares the command but never runs it. Check the model, the serial and the /dev/disk/by-id/ path.',
      noApi: 'No API for this: the application prepares the exact values and you type them in.',
      commandOnly:
        'No API call in this step, only a command: the application prepares it, and where an SSH connection is set up it runs it on your approval.',
      templateOnly:
        'The command has a blank in it (say <template>): the application does not know what goes there, so it will not run this step itself.',
      notWritten:
        'The application does not write this kind of object. A wrong firewall rule or port assignment can lock you out of the controller that would fix it, so the values are prepared exactly and entered by you.',
    },
    issue: {
      moduleMissingDeps: (title: string, missing: string) =>
        `“${title}” was left out because it is missing: ${missing}.`,
      moduleClash: (title: string, clash: string) =>
        `“${title}” cannot be enabled together with: ${clash}.`,
      networkIncomplete: (name: string) =>
        `The ${name} network has no range or no gateway — fill those in on the Parameters tab.`,
      vlanTwice: (vlan: number, previous: string, name: string) =>
        `VLAN ${vlan} appears twice: “${previous}” and “${name}”.`,
      vlanOutOfRange: (vlan: number, name: string) =>
        `VLAN ${vlan} (“${name}”) cannot map to a /24 network, because the third octet is the VLAN id. Pick a value between 1 and 254.`,
      vlanClash: (vlan: number, previous: string, household: string, role: string) =>
        `VLAN ${vlan} clashes: ${previous} and ${household} ${role}.`,
      roleClient: 'client',
      roleIot: 'IoT',
      roleGuest: 'guest',
      noHouseholds:
        'There are no households, so no client, IoT or guest networks will be created.',
      badIp: (label: string, ip: string) => `“${label}” does not have a valid IPv4 address: ${ip}`,
      ipTwice: (ip: string, previous: string, label: string) =>
        `${ip} is assigned twice: “${previous}” and “${label}”.`,
      ipOutOfSubnet: (label: string, ip: string, vlan: number, expected: string) =>
        `“${label}” (${ip}) is not in its own network; VLAN ${vlan} covers ${expected}0/24.`,
      badGatewayByte: (byte: number) =>
        `The gateway host octet is ${byte}, which is not a usable address in a /24.`,
      ipIsGateway: (label: string, ip: string) =>
        `“${label}” (${ip}) falls on the gateway’s own address.`,
      badPrefix: (prefix: string) =>
        `The IP prefix is “${prefix}”, but two octets are expected, for example 192.168.`,
      allowBelowDeny:
        'There is an allow rule below the default deny, so it would never take effect.',
    },
    importError: {
      notObject: 'The file does not contain a blueprint.',
      missingFields: (fields: string) => `Missing field in the file: ${fields}.`,
      missingLists: 'The file has no module or household list.',
      missingParams: 'The file has no parameters.',
    },
    automation: {
      auto: 'Automatic',
      assisted: 'Assisted',
      manual: 'Manual',
    },
    empty: 'Pick a blueprint, or create one.',
    handbookSaved: (path: string) => `Handbook saved: ${path}`,
    handbookSuffix: 'handbook',
    blueprintSaved: (path: string) => `Blueprint saved: ${path}`,
    householdCount: (n: number) => `${n} households`,
    moduleCount: (n: number) => `${n} modules`,
    issuesShort: (n: number) => `${n} contradictions`,
    households: 'Households',
    extraNetworks: 'Networks of your own',
    extraNetworksNote:
      'What the survey found and the blueprint does not describe. Part of the target state exactly as the preset\u2019s networks are: choosable as a port\u2019s native network, and present in the handbook and the plan. The role decides which trunks carry it — worth checking.',
    extraNetworkCount: (n: number) => (n === 1 ? '1 network' : `${n} networks`),
    extraNetworkNone: 'None. Loading the survey on the Ports tab offers them when it finds any.',
    netVlan: 'VLAN',
    netName: 'Name',
    netCidr: 'Range',
    netGateway: 'Gateway',
    netRoleLabel: 'Role',
    netPurpose: 'What it is for',
    netRole: {
      management: 'Management',
      trusted: 'Trusted',
      infra: 'Infrastructure',
      printers: 'Printers',
      dmz: 'DMZ',
      vpn: 'VPN',
      rdp: 'RDP',
      media: 'Media',
      'server-test': 'Test servers',
      'server-prod': 'Production servers',
      household: 'Household clients',
      iot: 'IoT / Wi-Fi devices',
      guest: 'Guest',
      cameras: 'Cameras',
    },
    householdsNote:
      'Every household gets a client network; whether IoT and guests are split the same way is decided under Addressing. Where the households are shut off from each other, the plan automatically carries the rule that does it — in both directions.',
    resetParams: 'Reset parameters to their defaults',
    handbookFile: 'Handbook',
    householdName: 'Name',
    householdSlug: 'Short name',
    householdClientVlan: 'Client VLAN',
    householdIotVlan: 'IoT VLAN',
    householdGuestVlan: 'Guest VLAN',
    newHousehold: 'Name of the new household',
  },

  target: {
    networks: 'Networks',
    networksHint:
      'The third octet is the VLAN id, so VLANs should stay between 1 and 254.',
    wifi: 'Wi-Fi and key assignment',
    wifiHint:
      'Under one SSID the key decides which network a client joins. The application neither stores nor generates the keys.',
    zones: 'Firewall zones',
    rules: 'Rules',
    rulesHint:
      'Order matters: specific allows sit above broad blocks, otherwise the block would swallow them.',
    objects: 'Address and port objects',
    guests: 'Guests',
    storage: 'Storage',
    services: 'Services',
    portProfiles: 'Port profiles',
    portProfilesHint:
      'Derived from the port layout, one per purpose rather than one per port. This is one of the two object kinds the application writes to the controller; which physical port gets which profile it does not write.',
    colNative: 'Native',
    colTagged: 'Tagged',
    colUsedBy: 'Used by',
    noNetworkChosen: 'no network chosen',
    colName: 'Name',
    colRange: 'Range',
    colGateway: 'Gateway',
    colKey: 'Key',
    colNote: 'Note',
    colZone: 'Zone',
    colNetworks: 'Networks',
    colRole: 'Role',
    colSource: 'Source',
    colTarget: 'Destination',
    colAction: 'Action',
    colLog: 'Log',
    colValue: 'Value',
    colKind: 'Type',
    colAddress: 'Address',
    colDevices: 'Devices',
    colExposure: 'Exposure',
    colReason: 'Reason',
    colWhere: 'Where',
    colPorts: 'Ports',
    colDisk: 'Disk',
    contradictions: (n: number) => `${n} contradictions in the target state`,
    notes: (n: number) => `${n} notes`,
    noNetworks: 'No networks: the network module is turned off.',
    wipesOnCreate: 'wipes on creation',
  },

  plan: {
    modeManual:
      'You carry out every step; the application prepares the commands and the checks.',
    modeAssisted:
      'The application prepares the exact values and commands; nothing runs without your approval, one command at a time.',
    modeAuto:
      'Where there is an API and a verified backup, the application may apply the change. Destructive storage work stays manual even then.',
    step: 'Step',
    estimatedTime: 'Estimated time',
    hours: ' h',
    automatable: 'Automatable',
    automatableHint: 'over an API, with a backup',
    assisted: 'Assisted',
    assistedHint: 'prepared value: typed in, or run over SSH',
    manualOnly: 'Manual only',
    precheck: 'Pre-check',
    verification: 'Verification',
    actionApi: 'API',
    actionCommand: 'command',
    actionUi: 'screen',
    sshTargetFor: (system: string) => `${system} commands run on`,
    sshTargetNote:
      'Every command goes to the kind of machine its step is about: Proxmox commands to the Proxmox machine, never to the UniFi gateway. The application classifies each one first, and anything destructive stays yours to run at a console.',
    sshNoRoute: (system: string) =>
      `No ${system} machine has an SSH connection with an accepted host key. Add one in the Survey view and these commands can be run from here — until then they can be copied.`,
    flavour: { proxmox: 'Proxmox', unifi: 'UniFi', other: 'Other machine' },
    sshClassifying: 'Asking what this command is allowed to do…',
    sshTemplateNote:
      'A shape to fill in, not a finished command: the application does not know what belongs in the blanks, so this one is yours to complete and run.',
    sshLocalConsoleNote:
      'This step needs someone at the machine: the change can cut the session it would be sent over. Copy it and run it at a console.',
    stepDone: 'Done',
    stepChanged: 'Changed',
    markHow: {
      ran: (when: string) => `Ran here without a failure · ${when}.`,
      manual: (when: string) => `Marked done by hand · ${when}.`,
      applied: (when: string) => `Written to the controller · ${when}.`,
      verified: (when: string) => `Already in place, by the controller · ${when}.`,
    },
    markStale: 'The step has changed since, so it no longer counts as done — look it over again.',
    markEarlier:
      'This is a tick from an earlier sitting. If you are not sure of it, the reading commands above show whether it still holds.',
    stepBlocked: (n: number) => (n === 1 ? '1 step first' : `${n} steps first`),
    waitsFor: 'These come first:',
    orderClear: 'What it rests on — all done:',
    markDone: 'This step is done (by hand, or run here)',
    orderBlockedNote:
      'This step’s commands rest on things that are not there yet. Do those first, or tick them off if you did them elsewhere.',
    runStep: 'Run the step',
    whereTheQueueIs:
      'One step runs here. The whole runnable queue — the controller write included, in the plan’s order, with a log — is carried out on the Run tab.',
    runStepTitle: (n: number) => `The step’s ${n} commands, in one go`,
    runStepNote:
      'The commands run in order and stop at the first failure. Every one of them goes through the native policy: what that refuses, nothing here runs.',
    runStepInterruptNote:
      'The commands run in order and stop at the first failure. Some of them can interrupt a service or the SSH session itself — those are listed below. Have a local console within reach before you start.',
    runStepConfirm: (n: number) =>
      `I have read all ${n} commands and agree to them running on this machine.`,
    mayInterrupt: 'May interrupt',
    sshRunHere: 'Run over SSH',
    sshFailed: 'Did not run',
    executionMode: 'Execution mode',
    modules: (n: number) => `${n} modules`,
    minutesTotal: (n: number) => `${n} min`,
    ofWhichDestructive: (n: number) => `${n} of them destructive`,
    todo: 'To do',
    backupRequired: 'backup required',
    localConsole: 'local console',
    cappedBelow: (level: string) => `Runs narrower than the mode you picked: ${level}.`,
  },

  guide: {
    titleSuffix: (name: string) => `${name} – installation handbook`,
    generated: (stamp: string) => `Generated handbook · ${stamp}`,
    cardModules: 'Modules',
    cardModulesHint: (n: number) => `${n} steps`,
    cardNetworks: 'Networks',
    cardNetworksHint: (n: number) => `${n} households`,
    cardRules: 'Rules',
    cardRulesHint: (n: number) => `${n} zones`,
    cardGuests: 'Guests',
    cardGuestsHint: (n: number) => `${n} storage entries`,
    cardTime: 'Estimated time',
    cardTimeValue: (hours: number) => `${hours} hours`,
    cardTimeHint: (auto: number, assisted: number, manual: number) =>
      `${auto} automatic · ${assisted} assisted · ${manual} manual`,
    issues: 'Open contradictions',
    targetState: 'Target state',
    networks: 'Networks',
    networkCols: ['VLAN', 'Name', 'Range', 'Gateway', 'Role'],
    wifi: 'Wi-Fi',
    ppskCols: ['Key', 'VLAN', 'Note'],
    zones: 'Firewall zones',
    zoneCols: ['Zone', 'Networks', 'Role'],
    addressObjects: 'Address objects',
    addressCols: ['Name', 'Address', 'Role'],
    portObjects: 'Port objects',
    portCols: ['Name', 'Protocol', 'Ports', 'Role'],
    rules: 'Rules',
    rulesNote: 'Order matters: the specific allows sit above the broad blocks.',
    ruleCols: ['#', 'Source', 'Target', 'Port', 'Action', 'Log', 'Reason'],
    allow: 'Allow',
    block: 'Block',
    yes: 'yes',
    guests: 'Guests',
    guestCols: ['ID', 'Name', 'Kind', 'VLAN', 'Address', 'vCPU', 'RAM', 'Disk', 'OS'],
    storage: 'Storage',
    storageCols: ['Name', 'Kind', 'Devices', 'Role'],
    storageDestructive: '— erased on creation',
    services: 'Services',
    serviceCols: ['Name', 'Where', 'Ports', 'Exposure', 'Role'],
    toc: 'Contents',
    executionPlan: 'Execution plan',
    executionNote:
      '“Automatic” steps can be applied by the application over the API, with a dry run and a verified backup. For “Assisted” steps it prepares the exact values and you type them in. “Manual” steps are never run by the application — every destructive storage operation belongs here.',
    minutes: (n: number) => `${n} min`,
    riskBadge: (label: string) => `${label} risk`,
    backupRequired: 'backup required',
    localConsole: 'local console needed',
    prechecks: 'Pre-checks',
    todo: 'To do',
    verification: 'Verification',
    footer: (stamp: string) => `Generated by Ultimate Network Assister · ${stamp}`,
    footerNote:
      'This document describes the planned target state. It is not a survey: it contains no live measurements.',
  },

  planText: {
    networksTitle: (n: number) => `Create ${n} networks`,
    networksDetail:
      'Every VLAN becomes its own network, with its own /24 range and gateway. Household networks carry the household’s name so the rules stay readable.',
    networkBody: (name: string, vlan: number, cidr: string, gw: string) =>
      `Create network: name=${name}, VLAN=${vlan}, range=${cidr}, gateway=${gw}, DHCP=enabled`,
    networksVerify: [
      'Every network appears in the list with the expected VLAN id.',
      'A test device gets an address from the right range.',
    ],
    ssidTitle: (name: string, keys: number) => `${name} – ${keys} PPSK keys`,
    ssidDetail: (purpose: string) =>
      `${purpose}. The per-key VLAN assignment is entered in the interface; the application neither stores nor generates the passwords.`,
    ssidActionLabel: 'SSID and PPSK',
    ssidLine: (name: string, security: string, band: string) =>
      `SSID: ${name} · security: ${security} · band: ${band}`,
    ssidVerify: [
      'Every key maps to its own household’s VLAN.',
      'A client using its key gets an address from the expected range.',
    ],

    portProfilesTitle: (n: number) => `Add ${n} port profiles`,
    portProfilesDetail:
      'A profile on its own changes nothing: it is inert until a port is pointed at it. That is why the application can write this one.',
    portProfileBody: (name: string, native: string | number, tagged: string) =>
      `Port profile: ${name} · native VLAN: ${native} · tagged VLANs: ${tagged}`,
    portProfilesVerify: ['Every profile appears in the list with the expected VLANs.'],
    portAssignTitle: (n: number) => `Assign ${n} ports`,
    portAssignDetail:
      'The application does not write this. An override on the wrong port can cut you off from the controller itself, with no way back from inside — so you get the values and the setting stays in your hands.',
    portAssignPrechecks: [
      'The uplink port towards the controller is identified, and you know which one it is.',
      'You have local access in case the switch becomes unreachable anyway.',
    ],
    portAssignLine: (idx: number, label: string, profile: string, poe: boolean) =>
      `  port ${idx} · ${label} → ${profile}${poe ? ' · PoE on' : ''}`,
    portAssignVerify: [
      'Every port carries the planned profile.',
      'A test device on the port gets an address from the expected VLAN.',
      'The controller and the switches stayed reachable.',
    ],
    zonesTitle: (n: number) => `Add ${n} firewall zones`,
    zonesDetail:
      'Zones give the rules their vocabulary: from here on you refer to roles, not IP ranges.',
    zoneBody: (name: string, vlans: string, purpose: string) =>
      `Zone: ${name} · networks: ${vlans} · role: ${purpose}`,
    zonesVerify: ['Every network belongs to exactly one zone.'],
    objectsTitle: (addresses: number, ports: number) =>
      `${addresses} address and ${ports} port objects`,
    objectsDetail:
      'TCP and UDP ports go into separate objects, so no allow is wider than it needs to be.',
    addressBody: (name: string, address: string, purpose: string) =>
      `Address object: ${name} = ${address} (${purpose})`,
    portBody: (name: string, protocol: string, ports: string, purpose: string) =>
      `Port object: ${name} = ${protocol} ${ports} (${purpose})`,
    objectsVerify: ['The SNMP UDP port did not end up among the TCP printer ports.'],
    allowsTitle: (n: number) => `${n} allow rules`,
    allowsDetail:
      'The specific allows go to the front of the chain. Add these first, or the block will lock you out of your own system.',
    allowsPrecheck: ['A backup of the current rule set has been downloaded.'],
    allowBody: (from: string, to: string, ports: string, order: number, purpose: string) =>
      `Allow · source: ${from} · target: ${to}${ports ? ` · port: ${ports}` : ''} · order: ${order} · reason: ${purpose}`,
    allowsVerify: ['The hypervisor interface is still reachable from the administration client.'],
    blocksTitle: (n: number) => `${n} block rules`,
    blocksDetail:
      'The broad blocks go below the allows, with logging. The last rule is the default deny.',
    blockBody: (from: string, to: string, ports: string, log: boolean, order: number) =>
      `Block · source: ${from} · target: ${to}${ports ? ` · port: ${ports}` : ''} · log: ${log ? 'yes' : 'no'} · order: ${order}`,
    blocksVerify: [
      'No household’s clients reach another household’s clients or IoT devices.',
      'No internal address answers from the guest network.',
      'Blocked attempts show up in the log.',
    ],

    trunkTitle: (bridge: string) => `VLAN-aware trunk bridge (${bridge})`,
    trunkDetailSeparate:
      'Management stays on its own physical interface and the guests’ trunk moves to a separate bridge. Converting the trunk then cannot cut the interface.',
    trunkDetailShared:
      'Careful: management and guest traffic share one interface, so converting the bridge will break remote access.',
    trunkPrechecks: [
      'A local monitor and keyboard, or remote console access, confirmed available.',
      '/etc/network/interfaces has been backed up.',
    ],
    trunkActions: {
      discover: 'Discover interfaces',
      backup: 'Back up the configuration',
      bridge: 'Trunk bridge',
      check: 'Check before applying',
      restore: 'Restore from the console',
    },
    trunkVerify: [
      'The hypervisor interface still answers on the management address.',
      'A test guest gets an address in its assigned VLAN.',
    ],

    identifyTitle: 'Identify the disks by a stable path',
    identifyDetail:
      'The /dev/sda name can change when a disk is added. Every step from here uses the /dev/disk/by-id/ path.',
    identifyActions: { inventory: 'Disk inventory', stablePaths: 'Stable paths', smart: 'SMART status' },
    identifyVerify: [
      'The model, serial and capacity of every disk you intend to use match the plan.',
    ],
    storageTitle: (name: string, kind: string) => `Create ${name} (${kind})`,
    storageDestructiveNote: ' The operation erases all data on the listed disks.',
    storagePrechecks: [
      'Disk model verified.',
      'Disk serial verified.',
      'Disk capacity verified.',
      '/dev/disk/by-id/ path verified.',
      'The disk holds nothing worth keeping.',
    ],
    storageVerifyZfs: ['The pool is ONLINE and both devices appear in it.'],
    storageVerifyFs: ['The filesystem mounts and is writable.'],
    storageActions: {
      poolCreate: 'Create the pool',
      poolStatus: 'Status',
      wipeTable: 'Wipe the partition table',
      mkfs: 'Filesystem',
      mergeMount: 'Merged mount',
      hardlink: 'Hardlink test',
      prepare: 'Preparation',
    },

    resourcesTitle: (n: number) => `Resource plan for ${n} guests`,
    resourcesDetail:
      'The allocation follows the chosen memory profile. This step only records the plan; the machines are created in their own modules.',
    resourcesVerify: [
      'The planned RAM total fits in physical memory, including the reserve left for the hypervisor.',
    ],

    printerTitle: 'Printer on its own network',
    printerDetail:
      'The printer moves to a separate VLAN with a fixed address, reachable only on the printing ports. The printer itself may not initiate traffic.',
    printerSwitchport: 'Switch port',
    printerSwitchportBody: (address: string) =>
      `The printer’s port goes into the printer VLAN in access mode; fixed address: ${address}`,
    printerSide: 'Printer-side settings',
    printerSideBody: 'A static address on the printer, or a DHCP reservation on the gateway.',
    printerVerify: [
      'A test print succeeds from every household.',
      'The printer’s web interface is reachable only from the administration zone.',
    ],

    idsTitle: (mode: string) => `Intrusion prevention: ${mode}`,
    idsDetailOff: 'Intrusion prevention stays off. We record that as a deliberate decision.',
    idsDetailOn:
      'Turning it on adds load to the gateway, so a maintenance window is the right time.',
    idsBody: (mode: string) => `Intrusion prevention mode: ${mode}`,
    idsVerify: ['Gateway load stays within an acceptable range after enabling it.'],
    upnpTitle: 'Disable automatic port opening',
    upnpDetail:
      'UPnP would let any internal device open a port outward. That overrides the firewall plan.',
    upnpBody: 'UPnP / automatic port forwarding: disabled',
    upnpVerify: ['The port-forwarding list contains only the documented entries.'],

    publishTitle: (n: number) => `Publish ${n} services`,
    publishDetail:
      'Every public service requires a long unique password, two-factor authentication, current updates and a targeted firewall rule.',
    publishPrechecks: [
      'The service being published is up to date.',
      'Two-factor authentication is enabled.',
    ],
    publishBody: (ports: string, host: string, name: string) =>
      `Port forward: ${ports} → ${host} · name: ${name}`,
    publishVerify: [
      'Only the listed ports answer from outside.',
      'Dynamic DNS points at the current public address.',
    ],

    backupExistingTitle: 'What backup there is now',
    backupExistingDetail:
      'Before anything is created, read what the cluster already has. A job that exists but produces nothing looks the same from outside as no job at all, and the two are fixed differently.',
    backupExistingVerify: [
      'The job list has been read, and it is known whether one already covers these guests.',
      'At least one store reports the “backup” content type.',
    ],
    backupCreateTitle: (store: string, schedule: string) =>
      `Create the backup job (${store}, ${schedule})`,
    backupCreateDetail:
      'One job covering every guest on the host, including any this plan did not create. The application prepares the exact command; running it over SSH needs your approval, because it changes the cluster.',
    backupCreatePrechecks: (store: string) => [
      `The ${store} store exists and accepts backups.`,
      'There is room on it for a full round plus the retention.',
      'No existing job already covers the same guests — two jobs at the same hour compete for the same disks.',
    ],
    backupCreateVerify: [
      'The job appears in Datacenter → Backup with the schedule given.',
      'Its next run is at the expected time.',
    ],
    backupProveTitle: 'Prove it produced something',
    backupProveDetail:
      'A schedule is intent; a file is evidence. After the first run, the files are what this application measures — and what a restore can actually use.',
    backupProveVerify: [
      'After the first run there is a file for every guest.',
      'A restore has been tried at least once, into a throwaway VM ID.',
    ],
    backupComment: 'Created from the deployment planner',
    backupActions: {
      list: 'Backup jobs the cluster has',
      stores: 'Stores that accept backups',
      create: 'Create the job',
      files: 'Files the job left behind',
    },

    bootTitle: 'Set the start-up order',
    bootDetail:
      'Name resolution and storage start first, then the services built on them. Without an order, dependent machines start with errors.',
    bootVerify: ['After a full restart every service becomes reachable on its own.'],

    k8sNetTitle: 'Create the cluster VLAN',
    k8sNetDetail:
      'The nodes go into their own network, so traffic inside the cluster does not mix with the household networks.',
    k8sNetBody: (name: string, vlan: number, cidr: string, gw: string) =>
      `Create network: name=${name}, VLAN=${vlan}, range=${cidr}, gateway=${gw}`,
    k8sNetVerify: ['The nodes get addresses from the cluster range.'],
    k8sNodesTitle: (n: number) => `Create ${n} nodes`,
    k8sNodesDetail:
      'Every node is the same size, so load spreads predictably. The addresses are fixed because the control plane refers to them.',
    k8sNodeComment: (ip: string) => `# fixed address: ${ip}`,
    k8sNodesVerify: ['Every node is reachable on its fixed address and sees the others.'],
    k8sControlTitle: 'Bring up the control plane',
    k8sControlDetail: (distro: string) =>
      `The ${distro} control plane starts on the first node; the join token comes from there.`,
    k8sControlPrecheck: ['The pod and service ranges do not clash with the home networks.'],
    k8sInstallLabel: 'Install',
    k8sInstallOther: (distro: string) =>
      `# bring up the ${distro} control plane per the distribution's documentation`,
    k8sTokenLabel: 'Read the token',
    k8sControlFallback: 'control-plane',
    k8sControlVerify: (name: string) => `The ${name} node is Ready.`,
    k8sJoinTitle: (n: number) => `Join ${n} nodes`,
    k8sJoinDetail: 'The worker nodes join using the control plane’s address and the token.',
    k8sJoinVerify: ['Every node is Ready and workloads spread across them.'],

    handoverTitle: 'Closing check',
    handoverDetail:
      'The system counts as finished only once all of the checks below have run.',
    handoverCross: (a: string, b: string) => `${a} clients do not reach ${b} clients.`,
    handoverVerify: [
      'No internal address is reachable from the guest network.',
      'Every backup job has run, and there is a proven restore test.',
      'Remote administration works only over the tunnel.',
    ],

    /* ------------------------------------------------- the host and its guests */
    baseReposTitle: 'Package sources',
    baseReposDetail:
      'On a host with no subscription the enterprise source fails every update. The no-subscription source carries the same Proxmox packages, without support.',
    baseReposVerify: [
      'apt-get update completes without an error.',
      'pve-enterprise.list is commented out and pve-no-subscription.list exists.',
    ],
    basePackagesTitle: 'Base packages and services',
    basePackagesDetail:
      'The rest of the plan assumes these: lldpd so the survey can see what is plugged into what, smartmontools for the disks, mergerfs for the media pool, zfsutils for the pools. The full upgrade can restart services.',
    basePackagesVerify: [
      'systemctl is-active lldpd smartd → active',
      'LLDP neighbours appear on the controller\u2019s topology.',
    ],
    baseActions: {
      check: 'What is on the host now',
      noSubscription: 'Enterprise source off, no-subscription on',
      update: 'Refresh the package list',
      upgrade: 'Full upgrade (services may restart)',
      packages: 'Install the base packages',
      services: 'Enable the services',
    },
    templateTitle: 'Download the LXC template',
    templateDetail:
      'Every container is built from this. The command asks the mirror which Debian standard image is current, so it is not tied to a file name that goes stale.',
    templateVerify: ['pveam list local → the downloaded template is listed.'],
    templateActions: {
      refresh: 'Refresh the template list',
      download: 'Download the newest Debian template',
    },
    guest: {
      title: (vmid: number, name: string) => `Create ${vmid} · ${name}`,
      detail: (os: string, purpose: string) =>
        `${os} — ${purpose}. The shell of the machine is built from the target state: cores, memory, disk, VLAN and address. If the machine already exists, the command leaves it alone.`,
      createLxc: 'Create the container',
      createVm: 'The virtual machine\u2019s shell',
      install: 'Attach the installer image (fill this in yourself)',
      start: 'Start it, and say what state it is in',
      verify: (vmid: number) => [
        `pct status ${vmid} or qm status ${vmid} → the machine exists.`,
        'It answers on the address it was given, in the right VLAN.',
      ],
    },
    snippetsTitle: 'Where cloud-init’s files live',
    snippetsDetail:
      'To install from a cloud image Proxmox hands the machine a file read on first boot, and it will only read that from a storage allowed to hold snippets. A stock install allows none. The existing content list is added to, never replaced.',
    snippetsVerify: ['pvesm status → local lists snippets among its contents.'],
    snippetsAction: 'Allow snippets on the local storage',
    imageTitle: 'Download the Debian cloud image',
    imageDetail:
      'This disk already has the system on it and nothing decided: name, user and address are handed to it on first boot. Every Linux guest is installed from it, with nothing to click.',
    imageVerify: ['sha512sum -c reports OK.'],
    imageAction: 'Download it, and check it against the published sum',
    system: {
      title: (vmid: number, name: string) => `${vmid} · ${name} — operating system`,
      detail: (os: string) =>
        `The ${os} cloud image imported as the system disk, sized from the plan, with the address and the login handed over by cloud-init. The machine comes up on its own, with no installer screen. It is given the host’s own keys — whatever can already reach the hypervisor as root should be able to reach what the hypervisor builds.`,
      applianceDetail: (os: string) =>
        `${os} imported as a finished disk image. It comes up on its own but reads no cloud-init: the fixed address is set in its own console — the plan says which one.`,
      importAppliance: 'Download the image, and import it',
      applianceAddress: 'Set the address in the machine’s own console',
      applianceVerify: (ip: string) => [
        'The machine has started and its console shows the interface.',
        ip ? `It answers on the network at ${ip}.` : 'The machine took an address from the network.',
      ],
      importDisk: 'Import the system disk, and size it',
      firstBoot: 'First boot: user, key, address, guest agent',
      start: 'Start it',
      waitForAgent: 'Wait until the guest agent answers',
      verify: (vmid: number, ip: string) => [
        `qm guest exec ${vmid} -- true → runs without an error.`,
        ip ? `The machine answers at ${ip}.` : 'The machine took an address from the network.',
      ],
    },
    inGuest: {
      title: (name: string) => `Install ${name} inside the machine`,
      detail: (os: string) =>
        `${os} — the shell of the machine exists; this is the software on it. For a container the host runs straight into it (pct exec); for a virtual machine the QEMU guest agent carries the command, so the operating system and qemu-guest-agent have to be there first.`,
      reachable: 'Does the machine answer',
      packages: 'Base packages inside the machine',
      repo: 'Add the vendor’s package source',
      download: 'Download, and the checksum of what arrived',
      install: 'Install it',
      configure: 'Set it up (fill in: token, password, domain)',
      verify: (name: string, where: string) => [
        `The ${name} service has started and is running.`,
        `It answers at: ${where}`,
      ],
    },
    join: {
      portTitle: 'Plugging the server in',
      portDetail: (device: string, idx: number) =>
        `According to the survey, nothing is lit on port ${idx} of ${device} right now, so that one will do. If it turns out to be taken (a machine that was switched off, say), any other free port is fine — just not the one connecting the switch to the router.`,
      portDetailAny:
        'The survey found no free port. Any switch port with nothing on it will do — just not the one connecting the switch to the router.',
      portLabel: 'Cable and port',
      portBody: (device: string, idx: number, lan: string) =>
        `Plug the server's network cable in here: ${device}, port ${idx}.\nUniFi → Devices → ${device} → Port Manager → port ${idx}: the network (Native VLAN / Network) should be “${lan}”. That is the factory setting, in which case there is nothing to do.`,
      portBodyAny: (lan: string) =>
        `Plug the server's network cable into a free switch port.\nUniFi → Devices → the switch → Port Manager → that port: the network (Native VLAN / Network) should be “${lan}”. That is the factory setting.`,
      portVerify: ['Once the server is on, the switch port lights up and UniFi shows the port as up.'],
      installTitle: 'Installing Proxmox with this address',
      installDetail:
        'The Proxmox installer (started from USB) asks about the network at the end. Type exactly these values there. The installer erases the disk you pick completely: choose the one the system goes on, not one holding data.',
      installLabel: 'The installer’s network page',
      installBody: (host: string, cidr: string, gateway: string) =>
        `Hostname (FQDN): ${host}.home.arpa\nIP Address (CIDR): ${cidr}\nGateway: ${gateway}\nDNS Server: ${gateway}`,
      installVerify: (address: string) => [
        `https://${address}:8006 opens in a browser (it will warn about the certificate, which is expected here).`,
      ],
      poolTitle: 'Room for the server’s address in UniFi’s DHCP range',
      poolDetail: (host: string, from: string, to: string) =>
        `UniFi currently hands out addresses from ${from} to ${to}, and the server’s address (${host}) is inside that range: one day it could give it to a phone. Start the range one address after the server’s. Nobody loses their connection; anything holding a lower address gets a new one at its next renewal.`,
      poolLabel: 'DHCP range',
      poolBody: (lan: string, from: string, to: string) =>
        `UniFi → Settings → Networks → ${lan} → DHCP Range\nStart: ${from}\nStop: ${to}`,
      poolVerify: (host: string) => [`The network’s DHCP range no longer includes ${host}.`],
      poolUnknownTitle: 'Keep the server’s address out of UniFi’s DHCP range',
      poolUnknownDetail: (host: string) =>
        `This survey did not read UniFi’s DHCP range yet. Have a look: if ${host} falls inside it, start the range one address after it. Run the survey again and this step comes with the exact values.`,
      poolUnknownBody: (lan: string, host: string) =>
        `UniFi → Settings → Networks → ${lan} → DHCP Range\n${host} must not fall between the start and the stop.`,
      reserveTitle: (name: string) => `Reserving ${name}’s address in UniFi`,
      reserveDetail:
        'The server uses its address on its own. Named and reserved in UniFi, it also shows up by name in the list, and UniFi never hands that address to anything else, even if someone widens the range later.',
      reserveLabel: 'Fixed IP',
      reserveBody: (name: string, host: string) =>
        `UniFi → Client Devices → find ${host} → Settings\nName: ${name}\nFixed IP Address: on, ${host}`,
      reserveVerify: (name: string) => [`UniFi’s client list shows the server as “${name}”, with a fixed address.`],
      guestsTitle: (n: number) => (n === 1 ? 'A fixed address for the machine on the server' : `Fixed addresses for the ${n} machines on the server`),
      guestsDetail:
        'The machines on the server get their addresses from UniFi. Reserved, they are always at the same address and show up by name. If you cannot find one by name, Proxmox shows its MAC address under the machine → Hardware → Network Device, and UniFi can search for that too.',
      guestsBody: (name: string, vmid: number) =>
        `UniFi → Client Devices → ${name} (${vmid} in Proxmox) → Settings\nFixed IP Address: on, keep the address it has`,
      guestsVerify: ['Every machine shows up in UniFi’s client list by name, with a fixed address.'],
      dnsTitle: 'The network’s DNS points at AdGuard',
      dnsDetail:
        'AdGuard only filters what is asked of it. So UniFi hands out AdGuard as the DNS server along with the addresses. Phones and computers pick it up the next time they reconnect; turning Wi-Fi off and on is enough.',
      dnsLabel: 'DNS server',
      dnsBody: (lan: string, name: string) =>
        `UniFi → Settings → Networks → ${lan} → DHCP Service Management → DNS Server: Manual\nDNS server 1: ${name}’s fixed address (reserved in the previous step)`,
      dnsVerify: ['After turning a phone’s Wi-Fi off and on, its requests appear in AdGuard’s query log.'],
    },
    reviewVerify: ['The module’s content has been reviewed and accepted.'],
  },

  ports: {
    tab: 'Ports',
    title: 'Port layout',
    subtitle: 'What is on which port — the VLAN pass-through follows from it',
    empty: 'No port entered yet.',
    emptyBody:
      'Add them by hand, or — if a survey has run — load the ports that are actually plugged in and change what needs to be different.',
    importFromSurvey: 'Load from the survey',
    importSummary: (added: number, enriched: number, unused: number) =>
      [
        added > 0 ? `${added} new ports` : '',
        enriched > 0 ? `${enriched} filled in from the survey` : '',
        unused > 0 ? `${unused} of them free` : '',
      ]
        .filter(Boolean)
        .join(' · '),
    importOnlyEmpty: (n: number) =>
      `The survey found nothing new: all ${n} ports it saw are already here.`,
    importNothing: 'The survey found no ports.',
    missingNetworks:
      'The survey found networks on the ports that the target state does not describe. You can add them exactly as the controller has them — then set what they are for (which trunks carry them) on the Parameters tab.',
    addMissingNetworks: (n: number) => (n === 1 ? 'Add the network' : `Add ${n} networks`),
    missingNetworksAdded: (n: number) =>
      `${n} networks added to the target state — check what they are for on the Parameters tab, then load the ports again.`,
    importUnmatched: (names: string[]) =>
      `The target state has no network for: ${names.join(', ')} — the native network on those ports was left empty.`,
    linksTitle: (n: number) =>
      n === 1
        ? '1 port links two UniFi devices, yet it is entered as an access port.'
        : `${n} ports link two UniFi devices, yet they are entered as access ports.`,
    linksBody:
      'On the controller these ports sit on the stock “Default” profile: the Default (1) network untagged, and everything else passed through. In the plan that is not an access port but a trunk — otherwise the access point on the far end loses all its Wi-Fi networks but one, and a switch loses every VLAN. The survey sees what is on the far end, and the role follows from it:',
    linkLine: (device: string, idx: number, far: string, role: string) =>
      `${device} · port ${idx}  →  ${far}  →  ${role}`,
    linksApply: (n: number) => `Set them all (${n})`,
    orphans: (n: number) =>
      `${n === 1 ? '1 access port has' : `${n} access ports have`} no network. The survey saw a machine on each, on a network the plan has no counterpart for — usually the controller’s default LAN. Pick where they belong; each row can still be changed on its own.`,
    orphansApply: (n: number) => `Set them (${n === 1 ? '1 port' : `${n} ports`})`,
    addPort: 'Add a device',
    addPortHint: 'The first port of a new device. Add further ports with the device’s own button.',
    addPortTo: '+ port',
    addPortToHint: (device: string) => `Add a port to ${device}`,
    deviceUnnamed: 'Unnamed device',
    devicePorts: (n: number) => (n === 1 ? '1 port' : `${n} ports`),
    deviceUnusedCount: (n: number) => `${n} free`,
    deviceName: 'Device name',
    removeDevice: (device: string) => `Remove every port on ${device}`,
    removeDeviceConfirm: 'Sure?',
    colDevice: 'Device',
    colPort: 'Port',
    colLabel: 'What is on it',
    colRole: 'Role',
    colNative: 'Native network',
    colTagged: 'Tagged VLANs',
    colProfile: 'Port profile',
    poe: 'PoE',
    roles: {
      access: 'Access – one network',
      ap: 'Access point',
      server: 'Server trunk',
      trunk: 'Switch trunk',
      uplink: 'Uplink',
      off: 'Disabled',
      unused: 'Free — nothing on it',
    },
    profiles: {
      accessPrefix: 'ACCESS',
      accessUnassigned: 'ACCESS-NO-NETWORK',
      ap: 'AP-TRUNK',
      server: 'SERVER-TRUNK',
      trunk: 'SWITCH-TRUNK',
      uplink: 'UPLINK',
      disabled: 'DISABLED',
      purpose: {
        access: 'A single network, untagged',
        ap: 'Every VLAN Wi-Fi can carry, tagged',
        server: 'Every VLAN a guest machine can sit in',
        trunk: 'Every VLAN, switch to switch',
        uplink: 'Every VLAN, towards the gateway',
        off: 'Switched off in the controller',
        unused: 'A free port the plan leaves alone',
      },
    },
    issue: {
      duplicate: (device: string, idx: number) =>
        `Port ${idx} on ${device} appears twice in the layout.`,
      noNetwork: (device: string, idx: number) =>
        `Port ${idx} on ${device} is an access port with no network chosen.`,
      unknownVlan: (device: string, idx: number, vlan: number) =>
        `Port ${idx} on ${device} carries VLAN ${vlan}, but no such network is in the target state.`,
      noUplink: (device: string) =>
        `No port on ${device} is marked as an uplink or a trunk — the switch would not reach the rest of the network.`,
    },
    writeNote:
      'The application writes the port profiles. It does not write which physical port gets which one: a wrong port override can cut you off from the controller itself, and there is no way back from inside the application. The plan tells you the exact values to set on the port.',
    profilesTitle: (n: number) => `Port profiles · ${n}`,
    portsTitle: 'Ports',
    usedBy: (n: number) => (n === 1 ? 'on 1 port' : `on ${n} ports`),
  },

  backupFindings: {
    jobName: (id: string) => `Backup job ${id}`,
    noSchedule: 'no schedule',
    today: 'today',
    daysAgo: (n: number) => `${n} days ago`,
    jobDisabled: 'The job is disabled, so it does not run.',
    noFiles: 'The job has left no backup at all on the store it names.',
    verificationFailed: 'The store reports that at least one backup failed verification.',
    staleFiles: (n: number) =>
      `The newest backup is ${n} days old, which is too old for the schedule.`,
    verifiedOk: (n: number) => `${n} backups on the store, and verification passed.`,
    notVerified: 'Backups exist, but no verification has vouched for them.',
    cannotVerify:
      'Backups exist. This store does not verify, so readability cannot be established from here.',
  },

  findings: {
    factVersion: 'Version',
    factCpu: 'CPU',
    factUptime: 'Uptime',
    factBridges: 'Bridges',
    factModel: 'Model',
    factFirmware: 'Firmware',
    factMac: 'MAC',
    factId: 'Id',
    factState: 'State',
    factHost: 'Host',
    factTags: 'Tags',
    factKind: 'Type',
    factCapacity: 'Capacity',
    factFree: 'Free',
    factEnabled: 'Enabled',
    factTotal: 'Total',
    factWireless: 'Wireless',
    factWired: 'Wired',
    factUnidentified: 'Unidentified',
    factLink: 'Link',
    factIsp: 'Provider',
    factWanGateway: 'Next hop',
    factDns: 'DNS',
    factSpeedtest: 'Last speed test',
    factAttached: 'Attached to',
    factUplinkPort: 'Uplink port',
    factVlanAware: 'VLAN-aware',
    factAddress: 'Address',
    factCarries: 'Carries',
    untagged: 'untagged',
    metricCpu: 'CPU',
    metricMemory: 'Memory',
    metricDisk: 'Disk',
    metricUsage: 'Usage',
    metricClients: 'Clients',
    metricAvailability: 'Availability',
    metricVcpu: 'vCPU',
    metricLatency: 'Latency',
    metricGuests: 'Guests on it',
    metricPortSpeed: 'Link speed',
    milliseconds: (n: number) => `${n} ms`,
    megabits: (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)} Gbit/s` : `${n} Mbit/s`),
    speedtestResult: (down: number, up: number) => `${down} / ${up} Mbit/s`,
    internet: 'Internet',
    bridgeInactive: (name: string) =>
      `${name} is configured but not up, so nothing on it has a network.`,
    bridgeTagWithoutVlanAware: (name: string) =>
      `A guest on ${name} is tagged into a VLAN, but the bridge is not VLAN-aware — the tag is not applied, and that guest is on the bridge's own network instead.`,
    wanDown: (name: string) =>
      `${name} is not carrying traffic, so the estate has no way out over this link.`,
    threads: (n: number) => `${n} threads`,
    days: (n: number) => `${n} days`,
    hours: (n: number) => `${n} hours`,
    offline: 'offline',
    vlanAware: 'VLAN-aware',
    factOn: 'Reported by',
    clientsMore: (n: number) => `+${n} more`,
    clientsUnplaced: (n: number) => `Unplaced clients · ${n}`,
    clientsNode: (n: number) => `Clients · ${n}`,
    clientsSubtitle: (wireless: number, wired: number) => `${wireless} wireless · ${wired} wired`,
    guestNotRunning: (state: string) => `The guest is not running (${state}).`,
    deviceOffline:
      'The device is not checking in with the controller, so its clients are unsupervised.',
    unknownVendor: (n: number) =>
      `The vendor of ${n} devices cannot be identified, so their classification is an inference.`,
    storageHigh: (name: string, pct: number) =>
      `${name} is at ${pct}%. Above 80%, usage measurably degrades write performance.`,
    notMeasured: 'Not measured',
    capacityActiveNoFigures:
      'The stores are mounted and answering, but appear in the list without a size. That means the token can see the store but may not read its usage: grant it Datastore.Audit on the /storage path under Datacenter → Permissions → API Tokens.',
    capacityNoStores:
      'The Proxmox nodes answered, but listed no stores at all. Proxmox filters /nodes/{node}/storage per store by the caller’s rights, so the usual cause is an API token without Datastore.Audit on the /storage path — granted under Datacenter → Permissions → API Tokens.',
    capacityNoFigures:
      'The stores were listed, but without sizes. That happens when a store is not mounted, or when the token can see the store but may not read its usage.',
    anyPort: 'any',
    anyTarget: 'any',
    signalV6Leak: (from: string, to: string) => `${from} → ${to}: reachable over IPv6`,
    signalV6LeakText:
      'The IPv4 ruleset separates these two networks and the IPv6 one does not, and both ends carry a routable IPv6 address. The block therefore holds for one address family only. Both rulesets and the addresses were read from the gateway.',
    signalOffline: (name: string) => `${name} is unreachable`,
    signalOfflineText:
      'The device is not checking in with the controller, so neither its state nor the traffic through it can be verified.',
    signalNoGuestSsid: 'No SSID is marked as guest',
    signalNoGuestSsidText:
      'Not one enabled SSID is marked as a guest network, so guest isolation does not apply automatically.',
    signalWeakWifi: (name: string) => `${name}: weak or missing encryption`,
    signalWeakWifiText: (mode: string) =>
      `The SSID security mode is “${mode}”. Traffic on it is not protected.`,
    signalRulesRead: (n: number) => `${n} firewall rules read, none of them proven`,
    signalRulesReadText:
      'The rules come from configuration. Only traffic measurement can prove they take effect, so the segmentation stays “unverified”.',
    signalStorage: (name: string, pct: number) => `${name} at ${pct}%`,
    signalStorageText: 'Above 90% write performance degrades sharply and snapshots can stall.',
    signalNonVlanBridge: 'A bridge on the host is not VLAN-aware',
    signalNonVlanBridgeText: (names: string) =>
      `${names} — VLAN tagging happens on the switch side. Converting it cuts the host network, so a local console is required.`,
    riskStorageFree: (free: string) => `${free} of free space left.`,
    riskGuestStopped: (name: string) => `${name} is not running`,
    riskGuestStoppedText: (state: string) =>
      `The guest state is “${state}”. If that is deliberate, consider taking it out of the boot order.`,
    riskDisk: (model: string) => `Disk fault: ${model}`,
    riskDiskText: (health: string) =>
      `The SMART state is “${health}”. Replace the disk before putting data on it.`,
    riskDeviceOffline: (name: string) => `${name} offline`,
    riskDeviceOfflineText:
      'The controller cannot see the device. This may need someone on site.',
    riskUnknownClients: (n: number) => `${n} unidentified clients`,
    riskUnknownClientsText:
      'The vendor cannot be determined, so their network classification is an inference.',
    profileReadOnly: 'Read-only · pinned certificate',
    profileNoCert: 'Certificate not accepted',
    statDevices: 'Network devices',
    statDevicesHint: (online: number, offline: number) => `${online} online · ${offline} offline`,
    statGuests: 'VMs and LXC',
    statGuestsHint: (vms: number, cts: number) => `${vms} VMs · ${cts} containers`,
    statNetworks: 'Networks',
    statNetworksHint: (n: number) => `with ${n} VLANs`,
    statRisks: 'Open risks',
    statRisksHint: (critical: number, other: number) =>
      `${critical} critical · ${other} attention`,
    statVerifiedRules: 'Proven rules',
    statVerifiedRulesHint: 'the survey does not measure traffic',
    statVerifiedRulesLive: 'found in the ruleset loaded on the gateway',
    memoryOf: (node: string) => `${node} memory`,
  },

  sshRules: [
    'Host key verification is mandatory; on a mismatch the connection is dropped.',
    'Passwords and keys stay in the Windows Credential Manager; the application does not store them.',
    'A changing command runs only after a backup or checkpoint, with an explicit approval.',
    'Before a network configuration change, the application asks for proven local console access.',
  ],

  run: {
    title: 'Run',
    subtitle:
      'What the application can carry out itself, queued in the plan’s order. Everything else — the decisions, the work done by hand, the destructive storage steps — stays on the Plan tab, which is where it belongs.',
    summary: (steps: number, unifi: number, ssh: number, commands: number) =>
      `${steps} steps · ${unifi} controller writes · ${ssh} over SSH, ${commands} commands in all`,
    runAll: 'Run the queue',
    running: 'Running…',
    stop: 'Stop',
    runThis: 'This step',
    route: 'Route',
    routeUnifi: 'controller API',
    routeSsh: 'SSH',
    needsRoute: (system: string) => `an SSH connection to a ${system} machine`,
    commands: 'Commands',
    empty:
      'There is nothing in this blueprint the application can carry out on its own right now: the steps need a decision, a local console, or a value only you can fill in. Every one of them is on the Plan tab, with the exact commands.',
    state: {
      idle: 'waiting',
      running: 'running',
      done: 'done',
      failed: 'failed',
    },
    byHandTitle: 'What has to be done by hand first',
    byHandNote:
      'The console cannot run these — they want a local console, because they can cut the very connection they would run over. The queue goes no further until you tick them off.',
    haltedWaiting: (title: string, waiting: string) => `— ${title} is waiting for: ${waiting}`,
    logTitle: 'What has happened so far',
    stopped: '— stopped',
    finished: '— the queue reached the end',
    haltedHere: (title: string) => `— halted here: ${title}`,
    controllerTitle: 'Controller write: backup, dry run, rollback',
  },

  apply: {
    desktopOnly:
      'Only the desktop application writes to a live system. In the browser the target state and the plan are visible, but Apply cannot start.',
    noTarget:
      'No UniFi profile has an accepted certificate. Add one in the Survey view, accept its fingerprint and run a survey — Apply compares the target state against the live one.',
    target: 'Target controller',
    nothingToApply:
      'This blueprint has nothing for Apply to write: it describes no UniFi networks or port profiles. Its work is in the plan, where the commands can be run over SSH on a saved profile.',
    operationCount: (n: number) => `${n} operations from the target state`,
    scopeNote:
      'Apply currently writes networks (VLANs) only. SSIDs and firewall rules stay prepared: a wrong rule order can lock you out of the controller itself, and that could no longer be fixed from here.',
    operationKind: {
      'unifi.network': 'Network',
      'unifi.portconf': 'Port profile',
      'unifi.firewallzone': 'Firewall zone',
      'unifi.firewallpolicy': 'Firewall rule',
      'unifi.client': 'Client reservation',
    },
    blocker: {
      noBackup: 'No recent site backup. It is required before writing.',
      noDryRun: 'No dry run for the current state.',
      notConfirmed: 'The dry run has not been confirmed.',
      staleConfirmation: 'The confirmation belongs to an earlier dry run. Run it again.',
      noSurvey: 'No UniFi survey. The live state has to be surveyed before writing.',
      duplicateKey: (field: string, value: string, previous: string, label: string) =>
        `Two operations refer to the same key (${field} ${value}): “${previous}” and “${label}”.`,
      conflicts: (n: number) =>
        `${n} operations clash with the live state. Those have to be settled by hand first.`,
      managementNetwork:
        'This network carries the current connection to the controller. The application will not change it: do it by hand, from a local console.',
      nameClash: (name: string, vlan: string) =>
        `A network called “${name}” already exists on another VLAN (${vlan}). Rename one of them.`,
      subnetClash: (subnet: string, name: string) =>
        `The ${subnet} range is already used by the “${name}” network.`,
      adminZone: (zone: string) =>
        `This rule names the “${zone}” zone, which is the zone this application reaches the controller through. A rule that closes that path cannot be undone through it, so it is prepared here and applied by you — from somewhere that would survive it.`,
      rulesetUnread:
        'The ruleset the gateway actually holds was not read, so nothing here could be confirmed afterwards. Give the gateway profile SSH access and survey again, and rules that deny become writable.',
      unknownZone: (zone: string) =>
        `The loaded ruleset never mentioned the “${zone}” zone, so what a rule there would close cannot be worked out. Unknown is not the same as harmless, and this is refused on that ground.`,
      vanished: (label: string) =>
        `“${label}” is no longer on the controller since the survey. Survey again.`,
      clientUnseen: (label: string) =>
        `“${label}” is not in UniFi's client list. A reservation can only be written for a machine UniFi has already seen: switch it on and survey again.`,
      vpnServerNetwork: (name: string) =>
        `The gateway's VPN server already serves this range as the “${name}” network. The application leaves it alone: that network belongs to the VPN server, and a second one on the same range would clash with it.`,
    },
    busyBackup: 'Taking a backup…',
    busyApply: 'Applying…',
    busyRollback: 'Rolling back…',
    gates: 'Gates',
    backup: 'Site backup',
    backupSaved: (path: string) => `Saved: ${path}`,
    backupHint: 'Required before writing. The application asks the controller for it and writes it to disk.',
    takeBackup: 'Take a backup',
    newBackup: 'New backup',
    takingBackup: 'Taking a backup…',
    dryRun: 'Dry run',
    dryRunHint: 'Compares the target state with the latest survey. Writes nothing.',
    dryRunSummary: (c: number, u: number, n: number, x: number) =>
      `${c} to create · ${u} to update · ${n} already correct · ${x} conflicts`,
    dryRunExternal: (n: number) => `${n} provided elsewhere`,
    runDryRun: 'Run a dry run',
    rerun: 'Run again',
    confirmation: 'Confirmation',
    confirmationHint: 'Available once the dry run has been reviewed.',
    confirmed: 'This confirmation is valid for a single run.',
    confirm: 'Reviewed, I confirm',
    revoke: 'Revoke',
    applyWith: (n: number) => `Apply (${n} operations)`,
    applying: 'Applying…',
    whatChanges: 'What would change',
    fields: 'Fields',
    field: {
      name: 'Name',
      purpose: 'Purpose',
      vlan: 'VLAN id',
      vlan_enabled: 'VLAN tagging',
      ip_subnet: 'Subnet',
      enabled: 'Enabled',
      forward: 'Forwarding',
      native_vlan: 'Native VLAN',
      tagged_vlans: 'Tagged VLANs',
      poe_mode: 'PoE',
      action: 'Action',
    } as Record<string, string>,
    journal: 'Run journal',
    journalCounts: (applied: number, failed: number, rolledBack: number) =>
      `${applied} applied · ${failed} failed · ${rolledBack} rolled back`,
    rollback: 'Roll back',
    rollingBack: 'Rolling back…',
    backupPath: 'Backup',
    verdicts: {
      create: 'Create',
      update: 'Update',
      noop: 'Already correct',
      conflict: 'Conflict',
      external: 'Provided elsewhere',
    },
    outcomes: {
      applied: 'applied',
      failed: 'failed',
      'rolled-back': 'rolled back',
      skipped: 'skipped',
    },
    aborted: (reason: string) => `The run stopped: ${reason}`,
  },
};
