import { p as Le, d as Te, h as Ee, q as We } from "./mount-SnJmq5X-.js";
const Vt = {
  accordion: {
    content: {
      base: "grid text-sm transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none data-[state=closed]:grid-rows-[0fr] data-[state=open]:grid-rows-[1fr]",
      variants: {},
      defaults: {}
    },
    item: {
      base: "border-b border-border",
      variants: {},
      defaults: {}
    },
    trigger: {
      base: "flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&[data-state=open]>svg]:rotate-180",
      variants: {},
      defaults: {}
    },
    trigger_icon: {
      base: "h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none"
    }
  },
  alert: {
    description: {
      base: "text-sm [&_p]:leading-relaxed",
      variants: {},
      defaults: {}
    },
    root: {
      base: "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
      variants: {
        appearance: {
          default: "bg-background text-foreground",
          destructive: "bg-background text-foreground border-destructive/50 [&>svg]:text-destructive"
        }
      },
      defaults: {
        appearance: "default"
      }
    },
    title: {
      base: "mb-1 font-medium leading-none tracking-tight",
      variants: {},
      defaults: {}
    }
  },
  alert_dialog: {
    backdrop: {
      base: "fixed inset-0 z-40 bg-black/80 transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=open]:pointer-events-auto data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none"
    },
    content: {
      base: "fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border border-input bg-background p-6 shadow-lg sm:rounded-lg transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=open]:pointer-events-auto data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    description: {
      base: "text-sm text-muted-foreground",
      variants: {},
      defaults: {}
    },
    footer: {
      base: "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      variants: {},
      defaults: {}
    },
    header: {
      base: "flex flex-col space-y-1.5 text-center sm:text-left",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
    },
    title: {
      base: "text-lg font-semibold leading-none tracking-tight",
      variants: {},
      defaults: {}
    }
  },
  avatar: {
    fallback: {
      base: "flex h-full w-full items-center justify-center rounded-full bg-muted",
      variants: {},
      defaults: {}
    },
    image: {
      base: "absolute inset-0 aspect-square h-full w-full object-cover",
      variants: {},
      defaults: {}
    },
    root: {
      base: "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
      variants: {},
      defaults: {}
    }
  },
  badge: {
    root: {
      base: "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      variants: {
        appearance: {
          primary: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
          secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
          destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
          outline: "text-foreground"
        }
      },
      defaults: {
        appearance: "primary"
      }
    }
  },
  breadcrumb: {
    ellipsis: {
      base: "flex size-9 items-center justify-center",
      variants: {},
      defaults: {}
    },
    item: {
      base: "inline-flex items-center gap-1.5",
      variants: {},
      defaults: {}
    },
    link: {
      base: "transition-colors motion-reduce:transition-none hover:text-foreground",
      variants: {},
      defaults: {}
    },
    list: {
      base: "flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5",
      variants: {},
      defaults: {}
    },
    page: {
      base: "font-normal text-foreground",
      variants: {},
      defaults: {}
    },
    separator: {
      base: "[&>svg]:size-3.5",
      variants: {},
      defaults: {}
    }
  },
  button: {
    root: {
      base: "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      variants: {
        appearance: {
          primary: "bg-primary text-primary-foreground hover:bg-primary/90",
          secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
          outline: "border border-primary bg-background text-primary hover:bg-accent hover:text-accent-foreground",
          ghost: "hover:bg-accent hover:text-accent-foreground",
          link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
          sm: "h-9 px-3",
          md: "h-10 px-4 py-2",
          lg: "h-11 px-8",
          icon: "h-10 w-10"
        }
      },
      defaults: {
        appearance: "primary",
        size: "md"
      }
    }
  },
  card: {
    content: {
      base: "px-6",
      variants: {
        padding: {
          with_header: "pt-0 pb-6",
          standalone: "py-6"
        }
      },
      defaults: {
        padding: "with_header"
      }
    },
    description: {
      base: "text-sm text-muted-foreground",
      variants: {},
      defaults: {}
    },
    footer: {
      base: "flex items-center p-6 pt-0",
      variants: {},
      defaults: {}
    },
    header: {
      base: "flex flex-col space-y-1.5 p-6",
      variants: {},
      defaults: {}
    },
    root: {
      base: "rounded-lg border bg-card text-card-foreground shadow-sm",
      variants: {},
      defaults: {}
    },
    title: {
      base: "text-2xl font-semibold leading-none tracking-tight",
      variants: {},
      defaults: {}
    }
  },
  carousel: {
    control: {
      base: "mt-3 flex items-center justify-between gap-4",
      variants: {},
      defaults: {}
    },
    indicator: {
      base: "h-2 w-2 rounded-full bg-border transition-colors motion-reduce:transition-none data-[current]:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      variants: {},
      defaults: {}
    },
    indicator_group: {
      base: "flex items-center gap-2",
      variants: {},
      defaults: {}
    },
    item: {
      base: "min-w-0 shrink-0 grow-0 basis-full",
      variants: {},
      defaults: {}
    },
    item_group: {
      base: "flex",
      variants: {},
      defaults: {}
    },
    next_trigger: {
      base: "inline-flex h-8 w-8 items-center justify-center rounded-full border border-input disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      variants: {},
      defaults: {}
    },
    prev_trigger: {
      base: "inline-flex h-8 w-8 items-center justify-center rounded-full border border-input disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      variants: {},
      defaults: {}
    },
    root: {
      base: "relative w-full",
      variants: {},
      defaults: {}
    }
  },
  checkbox: {
    label: {
      base: "ml-2 text-sm"
    },
    root: {
      base: "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground inline-flex items-center justify-center"
    },
    wrapper: {
      base: "inline-flex w-fit items-center rounded-sm has-[:focus-visible]:outline-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2"
    }
  },
  collapsible: {
    content: {
      base: "grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none data-[state=open]:grid-rows-[1fr]",
      variants: {},
      defaults: {}
    },
    root: {
      base: "w-full",
      variants: {},
      defaults: {}
    },
    trigger: {
      base: "inline-flex items-center justify-between gap-2 text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      variants: {},
      defaults: {}
    }
  },
  color_picker: {
    area: {
      base: "relative h-40 w-full rounded-md",
      variants: {},
      defaults: {}
    },
    area_background: {
      base: "h-full w-full rounded-md"
    },
    area_thumb: {
      base: "absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow focus-visible:ring-2 focus-visible:ring-white"
    },
    channel_input: {
      base: "mt-3 w-full rounded border border-input bg-background px-2 py-1 text-sm uppercase",
      variants: {},
      defaults: {}
    },
    channel_slider: {
      base: "relative mt-3 h-3 w-full rounded-full",
      variants: {},
      defaults: {}
    },
    content: {
      base: "z-50 w-64 rounded-md border border-input bg-popover p-3 text-popover-foreground shadow-md outline-none transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    control: {
      base: "inline-flex items-center gap-2",
      variants: {},
      defaults: {}
    },
    label: {
      base: "text-sm font-medium",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "z-50 pointer-events-none"
    },
    root: {
      base: "relative inline-block",
      variants: {},
      defaults: {}
    },
    slider_thumb: {
      base: "absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow focus-visible:ring-2 focus-visible:ring-white"
    },
    slider_track: {
      base: "absolute inset-0 rounded-full"
    },
    swatch: {
      base: "relative h-6 w-6 rounded border border-input",
      variants: {},
      defaults: {}
    },
    swatch_group: {
      base: "mt-3 flex flex-wrap gap-1.5",
      variants: {},
      defaults: {}
    },
    swatch_indicator: {
      base: "absolute inset-0 grid place-items-center text-xs text-white"
    },
    trigger: {
      base: "inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      variants: {},
      defaults: {}
    },
    value_swatch: {
      base: "h-4 w-4 rounded border border-input",
      variants: {},
      defaults: {}
    },
    value_text: {
      base: "text-sm tabular-nums",
      variants: {},
      defaults: {}
    }
  },
  combobox: {
    content: {
      base: "z-50 max-h-96 min-w-[var(--reference-width,8rem)] overflow-y-auto rounded-md border border-input bg-popover text-popover-foreground shadow-md p-1 transition-opacity duration-150 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none list-none m-0",
      variants: {},
      defaults: {}
    },
    control: {
      base: "relative flex items-center",
      variants: {},
      defaults: {}
    },
    input: {
      base: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      variants: {},
      defaults: {}
    },
    item: {
      base: "relative flex cursor-default select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    item_indicator: {
      base: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center"
    },
    label: {
      base: "text-sm font-medium leading-none mb-2 block",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "z-50"
    },
    root: {
      base: "relative",
      variants: {},
      defaults: {}
    },
    trigger: {
      base: "absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 flex items-center justify-center opacity-50 hover:opacity-100",
      variants: {},
      defaults: {}
    }
  },
  command: {
    backdrop: {
      base: "fixed inset-0 z-40 bg-black/80 transition-opacity duration-200 ease-out motion-reduce:transition-none motion-reduce:duration-0 data-[state=open]:opacity-100 data-[state=open]:pointer-events-auto data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none"
    },
    dialog: {
      base: "fixed left-1/2 top-1/4 z-50 grid w-full max-w-2xl -translate-x-1/2 gap-0 border border-input bg-background shadow-lg sm:rounded-lg overflow-hidden transition-opacity duration-200 ease-out motion-reduce:transition-none motion-reduce:duration-0 data-[state=open]:opacity-100 data-[state=open]:pointer-events-auto data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    empty: {
      base: "py-6 text-center text-sm text-muted-foreground",
      variants: {},
      defaults: {}
    },
    group: {
      base: "overflow-hidden p-1",
      variants: {},
      defaults: {}
    },
    heading: {
      base: "px-2 py-1.5 text-xs font-medium text-muted-foreground"
    },
    input: {
      base: "flex h-12 w-full bg-transparent py-3 px-4 text-sm outline-none placeholder:text-muted-foreground border-b border-input",
      variants: {},
      defaults: {}
    },
    item: {
      base: "relative flex cursor-default select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none gap-2 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    list: {
      base: "max-h-80 overflow-y-auto overflow-x-hidden p-1 list-none m-0",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "fixed inset-0 z-50 pointer-events-none"
    },
    shortcut: {
      base: "ml-auto text-xs text-muted-foreground"
    },
    trigger: {
      base: "inline-flex items-center justify-between h-10 px-4 rounded-md border border-input bg-background text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      variants: {},
      defaults: {}
    }
  },
  context_menu: {
    checkbox_item: {
      base: "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    content: {
      base: "z-50 min-w-[8rem] overflow-hidden rounded-md border border-input bg-popover p-1 text-popover-foreground shadow-md outline-none transition-opacity duration-150 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    item: {
      base: "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    item_indicator: {
      base: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
      variants: {},
      defaults: {}
    },
    label: {
      base: "px-2 py-1.5 text-sm font-semibold",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "z-50 pointer-events-none",
      variants: {},
      defaults: {}
    },
    radio_item: {
      base: "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    separator: {
      base: "-mx-1 my-1 h-px bg-muted",
      variants: {},
      defaults: {}
    },
    shortcut: {
      base: "ml-auto text-xs tracking-widest text-muted-foreground",
      variants: {},
      defaults: {}
    },
    sub_content: {
      base: "z-50 min-w-[8rem] overflow-hidden rounded-md border border-input bg-popover p-1 text-popover-foreground shadow-md outline-none transition-opacity duration-150 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    sub_trigger: {
      base: "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    }
  },
  data_table: {
    checkbox: {
      base: "h-4 w-4 shrink-0 rounded-sm border border-primary accent-primary cursor-pointer ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      variants: {},
      defaults: {}
    },
    column_header: {
      base: "inline-flex items-center gap-1 transition-colors motion-reduce:transition-none hover:text-foreground",
      variants: {},
      defaults: {}
    }
  },
  date_picker: {
    calendar: {
      base: "inline-block rounded-md border border-border bg-background p-3",
      variants: {},
      defaults: {}
    },
    content: {
      base: "z-50 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-md outline-none pointer-events-auto transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none"
    },
    control: {
      base: "flex items-center rounded-md border border-input bg-background ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
    },
    day: {
      base: "w-9 h-9 inline-flex items-center justify-center rounded-md text-sm transition-colors motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground data-[selected]:bg-primary data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary data-[today]:font-bold data-[outside-range]:text-muted-foreground/40 data-[disabled]:opacity-40 data-[disabled]:pointer-events-none"
    },
    day_cell: {
      base: "p-0 text-center [&:has([data-in-range])]:bg-accent [&:has([data-in-hover-range])]:bg-accent/50 [&:has([data-range-start])]:rounded-l-md [&:has([data-hover-range-start])]:rounded-l-md [&:has([data-range-end])]:rounded-r-md [&:has([data-hover-range-end])]:rounded-r-md"
    },
    input: {
      base: "flex-1 h-10 min-w-0 bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
    },
    nav_button: {
      base: "h-7 w-7 inline-flex items-center justify-center rounded-md text-muted-foreground transition-colors motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground"
    },
    positioner: {
      base: "z-50 pointer-events-none"
    },
    root: {
      base: "inline-block",
      variants: {},
      defaults: {}
    },
    trigger: {
      base: "h-10 w-10 shrink-0 inline-flex items-center justify-center text-muted-foreground hover:text-foreground"
    },
    view_control: {
      base: "flex items-center justify-between px-1 pb-2"
    },
    view_trigger: {
      base: "text-sm font-medium px-2 py-1 rounded-md hover:bg-accent"
    },
    week_day: {
      base: "w-9 h-9 text-xs font-normal text-muted-foreground"
    }
  },
  dialog: {
    backdrop: {
      base: "fixed inset-0 z-40 bg-black/80 transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=open]:pointer-events-auto data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none"
    },
    content: {
      base: "fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 border border-input bg-background p-6 shadow-lg sm:rounded-lg transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=open]:pointer-events-auto data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    description: {
      base: "text-sm text-muted-foreground",
      variants: {},
      defaults: {}
    },
    footer: {
      base: "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      variants: {},
      defaults: {}
    },
    header: {
      base: "flex flex-col space-y-1.5 text-center sm:text-left",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
    },
    title: {
      base: "text-lg font-semibold leading-none tracking-tight",
      variants: {},
      defaults: {}
    }
  },
  drawer: {
    backdrop: {
      base: "fixed inset-0 z-40 bg-black/80 transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=open]:pointer-events-auto data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none"
    },
    content_base: {
      base: "z-50 grid gap-4 bg-background p-6 shadow-lg transition-transform duration-300 ease-out motion-reduce:transition-none motion-reduce:translate-x-0 motion-reduce:translate-y-0 data-[state=open]:pointer-events-auto data-[state=closed]:pointer-events-none"
    },
    content_side: {
      variants: {
        value: {
          top: "fixed inset-x-0 top-0 w-full max-h-screen border border-input data-[state=open]:translate-y-0 data-[state=closed]:-translate-y-full",
          right: "fixed inset-y-0 right-0 h-full w-3/4 sm:max-w-sm border border-input data-[state=open]:translate-x-0 data-[state=closed]:translate-x-full",
          bottom: "fixed inset-x-0 bottom-0 w-full max-h-screen border border-input data-[state=open]:translate-y-0 data-[state=closed]:translate-y-full",
          left: "fixed inset-y-0 left-0 h-full w-3/4 sm:max-w-sm border border-input data-[state=open]:translate-x-0 data-[state=closed]:-translate-x-full"
        }
      }
    },
    description: {
      base: "text-sm text-muted-foreground",
      variants: {},
      defaults: {}
    },
    footer: {
      base: "mt-auto flex flex-col gap-2",
      variants: {},
      defaults: {}
    },
    header: {
      base: "grid gap-1.5 text-center sm:text-left",
      variants: {},
      defaults: {}
    },
    title: {
      base: "text-lg font-semibold leading-none tracking-tight",
      variants: {},
      defaults: {}
    }
  },
  dropdown_menu: {
    checkbox_item: {
      base: "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    content: {
      base: "z-50 min-w-[8rem] overflow-hidden rounded-md border border-input bg-popover p-1 text-popover-foreground shadow-md outline-none transition-opacity duration-150 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    item: {
      base: "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    item_indicator: {
      base: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
      variants: {},
      defaults: {}
    },
    label: {
      base: "px-2 py-1.5 text-sm font-semibold",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "z-50 pointer-events-none",
      variants: {},
      defaults: {}
    },
    radio_item: {
      base: "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    separator: {
      base: "-mx-1 my-1 h-px bg-muted",
      variants: {},
      defaults: {}
    },
    shortcut: {
      base: "ml-auto text-xs tracking-widest text-muted-foreground",
      variants: {},
      defaults: {}
    },
    sub_content: {
      base: "z-50 min-w-[8rem] overflow-hidden rounded-md border border-input bg-popover p-1 text-popover-foreground shadow-md outline-none transition-opacity duration-150 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    sub_trigger: {
      base: "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    }
  },
  file_upload: {
    dropzone: {
      base: "flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input bg-background px-6 py-10 text-center text-sm text-muted-foreground transition-colors motion-reduce:transition-none cursor-pointer data-[dragging]:border-ring data-[dragging]:bg-accent",
      variants: {},
      defaults: {}
    },
    item: {
      base: "flex items-center gap-3 rounded-md border border-input p-2 text-sm"
    },
    item_delete: {
      base: "shrink-0 rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    },
    list: {
      base: "flex flex-col gap-2 empty:hidden",
      variants: {},
      defaults: {}
    },
    root: {
      base: "flex flex-col gap-3",
      variants: {},
      defaults: {}
    },
    trigger: {
      base: "inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium shadow-sm transition-colors motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      variants: {},
      defaults: {}
    }
  },
  form: {
    description: {
      base: "text-sm text-muted-foreground",
      variants: {},
      defaults: {}
    },
    field: {
      base: "space-y-2",
      variants: {},
      defaults: {}
    },
    label: {
      base: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      variants: {},
      defaults: {}
    },
    message: {
      base: "text-sm font-medium text-destructive",
      variants: {},
      defaults: {}
    },
    root: {
      base: "space-y-6",
      variants: {},
      defaults: {}
    }
  },
  hover_card: {
    content: {
      base: "z-50 w-64 rounded-md border border-input bg-popover p-4 text-popover-foreground shadow-md outline-none transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "z-50 pointer-events-none"
    },
    trigger: {
      base: "inline-flex items-center underline-offset-4 hover:underline cursor-pointer",
      variants: {},
      defaults: {}
    }
  },
  input: {
    root: {
      base: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:ring-destructive",
      variants: {},
      defaults: {}
    }
  },
  input_otp: {
    root: {
      base: "inline-flex items-center gap-2",
      variants: {},
      defaults: {}
    },
    slot: {
      base: "h-10 w-10 rounded-md border border-input bg-background text-center text-base shadow-sm transition-colors motion-reduce:transition-none outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
    }
  },
  label: {
    root: {
      base: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      variants: {},
      defaults: {}
    }
  },
  navigation_menu: {
    content: {
      base: "fixed z-50 min-w-48 rounded-md border border-input bg-popover p-2 text-popover-foreground shadow-md outline-none transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    item: {
      base: "relative",
      variants: {},
      defaults: {}
    },
    link: {
      base: "block rounded px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      variants: {},
      defaults: {}
    },
    list: {
      base: "flex items-center gap-1",
      variants: {},
      defaults: {}
    },
    root: {
      base: "relative flex",
      variants: {},
      defaults: {}
    },
    trigger: {
      base: "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground data-[state=open]:bg-accent ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      variants: {},
      defaults: {}
    }
  },
  number_input: {
    root: {
      base: "flex items-center rounded-md border border-input bg-background ring-offset-background overflow-hidden focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 data-[invalid]:border-destructive data-[invalid]:focus-within:ring-destructive data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
      variants: {
        size: {
          sm: "h-9",
          md: "h-10",
          lg: "h-11"
        }
      },
      defaults: {
        size: "md"
      }
    }
  },
  pagination: {
    content: {
      base: "flex flex-row items-center gap-1",
      variants: {},
      defaults: {}
    },
    ellipsis: {
      base: "flex h-9 w-9 items-center justify-center",
      variants: {},
      defaults: {}
    },
    link: {
      base: "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring h-10 w-10",
      variants: {
        state: {
          active: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
          inactive: "hover:bg-accent hover:text-accent-foreground"
        }
      },
      defaults: {
        state: "inactive"
      }
    },
    next: {
      base: "gap-1 w-auto pr-2.5"
    },
    previous: {
      base: "gap-1 w-auto pl-2.5"
    },
    root: {
      base: "mx-auto flex w-full justify-center",
      variants: {},
      defaults: {}
    }
  },
  popover: {
    content: {
      base: "z-50 w-72 rounded-md border border-input bg-popover p-4 text-popover-foreground shadow-md outline-none transition-opacity duration-200 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "z-50 pointer-events-none"
    }
  },
  progress: {
    bar: {
      base: "h-full w-full flex-1 bg-primary transition-all motion-reduce:transition-none"
    },
    root: {
      base: "relative h-4 w-full overflow-hidden rounded-full bg-secondary",
      variants: {},
      defaults: {}
    }
  },
  radio_group: {
    control: {
      base: "aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 flex items-center justify-center"
    },
    indicator: {
      base: "h-2.5 w-2.5 rounded-full bg-primary data-[state=checked]:opacity-100 data-[state=unchecked]:opacity-0 transition-opacity motion-reduce:transition-none"
    },
    item: {
      base: "inline-flex w-fit items-center gap-2 cursor-pointer data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    root: {
      base: "grid gap-2",
      variants: {},
      defaults: {}
    }
  },
  rating_group: {
    control: {
      base: "flex items-center gap-1",
      variants: {},
      defaults: {}
    },
    item: {
      base: "group relative inline-block h-6 w-6 cursor-pointer text-muted-foreground transition-colors motion-reduce:transition-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[readonly]:cursor-default rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      variants: {},
      defaults: {}
    },
    label: {
      base: "text-sm font-medium leading-none",
      variants: {},
      defaults: {}
    },
    root: {
      base: "flex flex-col gap-2",
      variants: {},
      defaults: {}
    }
  },
  select: {
    content: {
      base: "z-50 max-h-96 min-w-[var(--reference-width,8rem)] overflow-hidden rounded-md border border-input bg-popover text-popover-foreground shadow-md transition-opacity duration-150 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    item: {
      base: "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[state=checked]:font-medium",
      variants: {},
      defaults: {}
    },
    item_indicator: {
      base: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center"
    },
    label: {
      base: "py-1.5 pl-8 pr-2 text-sm font-semibold text-muted-foreground",
      variants: {},
      defaults: {}
    },
    list: {
      base: "p-1"
    },
    positioner: {
      base: "z-50"
    },
    root: {
      base: "relative inline-block",
      variants: {},
      defaults: {}
    },
    trigger: {
      base: "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      variants: {},
      defaults: {}
    },
    trigger_indicator: {
      base: "ml-2 h-4 w-4 opacity-50"
    },
    value: {
      base: "pointer-events-none truncate",
      variants: {},
      defaults: {}
    }
  },
  separator: {
    root: {
      base: "shrink-0 bg-border",
      variants: {
        orientation: {
          horizontal: "h-[1px] w-full",
          vertical: "h-full w-[1px]"
        }
      },
      defaults: {
        orientation: "horizontal"
      }
    }
  },
  sidebar: {
    backdrop: {
      base: "fixed inset-0 z-40 bg-black/50 hidden lg:hidden group-data-[mobile=open]/sidebar:block"
    },
    content: {
      base: "flex flex-1 min-h-0 flex-col gap-2 overflow-auto p-2",
      variants: {},
      defaults: {}
    },
    footer: {
      base: "flex flex-col gap-2 p-2",
      variants: {},
      defaults: {}
    },
    group: {
      base: "relative flex w-full min-w-0 flex-col p-2",
      variants: {},
      defaults: {}
    },
    group_label: {
      base: "flex h-8 shrink-0 items-center px-2 text-xs font-medium text-muted-foreground transition-[opacity,height] duration-200 motion-reduce:transition-none group-data-[state=collapsed]/sidebar:h-0 group-data-[state=collapsed]/sidebar:opacity-0 group-data-[state=collapsed]/sidebar:overflow-hidden",
      variants: {},
      defaults: {}
    },
    group_summary: {
      base: "flex h-8 shrink-0 cursor-pointer select-none items-center px-2 text-xs font-medium text-muted-foreground list-none [&::-webkit-details-marker]:hidden transition-[opacity,height] duration-200 motion-reduce:transition-none group-data-[state=collapsed]/sidebar:h-0 group-data-[state=collapsed]/sidebar:opacity-0 group-data-[state=collapsed]/sidebar:overflow-hidden"
    },
    header: {
      base: "flex flex-col gap-2 p-2",
      variants: {},
      defaults: {}
    },
    input: {
      base: "h-8 w-full rounded-md border border-sidebar-border bg-background px-2 text-sm shadow-none outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[state=collapsed]/sidebar:hidden",
      variants: {},
      defaults: {}
    },
    inset: {
      base: "flex grow flex-col min-w-0 group-data-[variant=inset]/sidebar:m-2 group-data-[variant=inset]/sidebar:rounded-xl group-data-[variant=inset]/sidebar:border group-data-[variant=inset]/sidebar:border-sidebar-border group-data-[variant=inset]/sidebar:bg-background group-data-[variant=inset]/sidebar:shadow-sm",
      variants: {},
      defaults: {}
    },
    menu: {
      base: "flex w-full min-w-0 flex-col gap-1",
      variants: {},
      defaults: {}
    },
    menu_action: {
      base: "absolute right-1 top-1.5 flex h-6 w-6 items-center justify-center rounded-md text-sidebar-foreground outline-none transition-opacity opacity-0 group-hover/menu-item:opacity-100 focus-visible:opacity-100 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[state=collapsed]/sidebar:hidden",
      variants: {},
      defaults: {}
    },
    menu_badge: {
      base: "pointer-events-none absolute right-2 top-1/2 flex h-5 min-w-5 -translate-y-1/2 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground group-data-[state=collapsed]/sidebar:hidden",
      variants: {},
      defaults: {}
    },
    menu_button: {
      base: "flex w-full items-center gap-2 overflow-hidden rounded-md px-2 py-1.5 text-left text-sm text-sidebar-foreground outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring disabled:pointer-events-none disabled:opacity-50 aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground aria-[current=page]:font-medium group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:[&>span]:sr-only",
      variants: {},
      defaults: {}
    },
    menu_collapsible: {
      base: "group/collapsible wabi-collapsible",
      variants: {},
      defaults: {}
    },
    menu_collapsible_summary: {
      base: "flex w-full items-center gap-2 overflow-hidden rounded-md px-2 py-1.5 text-left text-sm text-sidebar-foreground outline-none transition-colors cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:[&>span]:sr-only group-data-[state=collapsed]/sidebar:[&>.chevron]:hidden"
    },
    menu_item: {
      base: "group/menu-item relative",
      variants: {},
      defaults: {}
    },
    menu_skeleton: {
      base: "flex h-8 items-center gap-2 rounded-md px-2",
      variants: {},
      defaults: {}
    },
    menu_skeleton_bar: {
      base: "bar h-4 max-w-[70%] flex-1 animate-pulse motion-reduce:animate-none rounded-md bg-sidebar-accent group-data-[state=collapsed]/sidebar:hidden"
    },
    menu_skeleton_icon: {
      base: "size-4 shrink-0 animate-pulse motion-reduce:animate-none rounded-md bg-sidebar-accent"
    },
    menu_sub: {
      base: "ml-3.5 flex min-w-0 flex-col gap-1 border-l border-sidebar-border px-2.5 py-1 group-data-[state=collapsed]/sidebar:hidden data-[flyout=open]:!flex data-[flyout=open]:!fixed data-[flyout=open]:z-50 data-[flyout=open]:min-w-48 data-[flyout=open]:ml-0 data-[flyout=open]:border-l-0 data-[flyout=open]:rounded-md data-[flyout=open]:border data-[flyout=open]:border-sidebar-border data-[flyout=open]:bg-sidebar data-[flyout=open]:p-1 data-[flyout=open]:shadow-lg",
      variants: {},
      defaults: {}
    },
    menu_sub_button: {
      base: "flex h-7 w-full min-w-0 items-center gap-2 overflow-hidden rounded-md px-2 text-sm text-sidebar-foreground outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground aria-[current=page]:font-medium",
      variants: {},
      defaults: {}
    },
    menu_sub_item: {
      base: "relative",
      variants: {},
      defaults: {}
    },
    provider: {
      base: "group/sidebar flex min-h-svh w-full",
      variants: {},
      defaults: {}
    },
    rail_base: {
      base: "absolute inset-y-0 z-20 hidden w-4 lg:flex items-center justify-center outline-none group/rail after:absolute after:inset-y-0 after:w-px after:bg-sidebar-border after:transition-colors hover:after:bg-sidebar-ring focus-visible:after:bg-sidebar-ring"
    },
    rail_side: {
      variants: {
        value: {
          left: "right-0 cursor-w-resize after:right-0",
          right: "left-0 cursor-e-resize after:left-0"
        }
      }
    },
    root_base: {
      base: "flex flex-col bg-sidebar text-sidebar-foreground overflow-hidden fixed inset-y-0 z-50 w-64 transition-transform duration-200 ease-in-out motion-reduce:transition-none group-data-[mobile=open]/sidebar:translate-x-0 lg:sticky lg:top-0 lg:z-auto lg:h-svh lg:translate-x-0 lg:transition-[width] lg:motion-reduce:transition-none lg:w-64 group-data-[state=collapsed]/sidebar:lg:w-[3.25rem] group-data-[variant=floating]/sidebar:m-2 group-data-[variant=floating]/sidebar:h-[calc(100svh-1rem)] group-data-[variant=floating]/sidebar:rounded-lg group-data-[variant=floating]/sidebar:border group-data-[variant=floating]/sidebar:border-sidebar-border group-data-[variant=floating]/sidebar:shadow-lg group-data-[variant=inset]/sidebar:border-0 group-data-[variant=inset]/sidebar:bg-transparent"
    },
    root_side: {
      variants: {
        value: {
          left: "left-0 border-r border-sidebar-border -translate-x-full",
          right: "right-0 border-l border-sidebar-border translate-x-full"
        }
      }
    },
    trigger: {
      base: "inline-flex h-9 w-9 items-center justify-center rounded-md text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
      variants: {},
      defaults: {}
    }
  },
  skeleton: {
    root: {
      base: "animate-pulse motion-reduce:animate-none rounded-md bg-muted",
      variants: {},
      defaults: {}
    }
  },
  slider: {
    label: {
      base: "text-sm font-medium leading-none mb-2",
      variants: {},
      defaults: {}
    },
    range: {
      base: "absolute h-full bg-primary data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-full",
      variants: {},
      defaults: {}
    },
    thumb: {
      base: "block h-3 w-3 rounded-full border border-primary bg-foreground shadow-sm top-1/2 -translate-y-1/2 data-[orientation=vertical]:top-auto data-[orientation=vertical]:left-1/2 data-[orientation=vertical]:translate-y-0 data-[orientation=vertical]:-translate-x-1/2 ring-offset-background transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      variants: {},
      defaults: {}
    },
    track: {
      base: "relative h-2 w-full grow overflow-hidden rounded-full bg-secondary data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2",
      variants: {},
      defaults: {}
    }
  },
  splitter: {
    panel: {
      base: "overflow-auto",
      variants: {},
      defaults: {}
    },
    resize_trigger: {
      base: "group relative flex items-center justify-center bg-border transition-colors motion-reduce:transition-none hover:bg-primary/40 data-[focus]:bg-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 data-[orientation=horizontal]:w-1.5 data-[orientation=horizontal]:cursor-col-resize data-[orientation=vertical]:h-1.5 data-[orientation=vertical]:cursor-row-resize",
      variants: {},
      defaults: {}
    }
  },
  switch: {
    label: {
      base: "text-sm font-medium leading-none"
    },
    root: {
      base: "inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors motion-reduce:transition-none outline-none data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring data-[focus-visible]:ring-offset-2 data-[focus-visible]:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input"
    },
    thumb: {
      base: "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform motion-reduce:transition-none data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
    },
    wrapper: {
      base: "inline-flex w-fit items-center gap-2"
    }
  },
  table: {
    body: {
      base: "[&_tr:last-child]:border-0",
      variants: {},
      defaults: {}
    },
    caption: {
      base: "mt-4 text-sm text-muted-foreground",
      variants: {},
      defaults: {}
    },
    cell: {
      base: "p-4 align-middle [&:has([role=checkbox])]:pr-0",
      variants: {},
      defaults: {}
    },
    footer: {
      base: "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
      variants: {},
      defaults: {}
    },
    head: {
      base: "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
      variants: {},
      defaults: {}
    },
    header: {
      base: "[&_tr]:border-b",
      variants: {},
      defaults: {}
    },
    root: {
      base: "w-full caption-bottom text-sm",
      variants: {},
      defaults: {}
    },
    row: {
      base: "border-b transition-colors motion-reduce:transition-none hover:bg-muted/50 data-[state=selected]:bg-muted",
      variants: {},
      defaults: {}
    },
    wrapper: {
      base: "relative w-full overflow-auto"
    }
  },
  tabs: {
    content: {
      base: "mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      variants: {},
      defaults: {}
    },
    list: {
      base: "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground group-data-[variant=pill]/tabs:rounded-full group-data-[variant=pill]/tabs:gap-1 group-data-[variant=pill]/tabs:border group-data-[variant=pill]/tabs:border-border group-data-[variant=pill]/tabs:bg-muted/40 group-data-[variant=underline]/tabs:w-full group-data-[variant=underline]/tabs:justify-start group-data-[variant=underline]/tabs:gap-4 group-data-[variant=underline]/tabs:rounded-none group-data-[variant=underline]/tabs:bg-transparent group-data-[variant=underline]/tabs:border-b group-data-[variant=underline]/tabs:border-border group-data-[variant=underline]/tabs:px-4 group-data-[variant=underline]/tabs:py-0 group-data-[variant=underline]/tabs:h-auto",
      variants: {},
      defaults: {}
    },
    root: {
      base: "group/tabs",
      variants: {},
      defaults: {}
    },
    trigger: {
      base: "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-disabled:cursor-not-allowed aria-selected:bg-background aria-selected:text-foreground aria-selected:shadow-sm group-data-[variant=pill]/tabs:rounded-full group-data-[variant=pill]/tabs:text-muted-foreground group-data-[variant=pill]/tabs:hover:text-foreground group-data-[variant=pill]/tabs:aria-selected:bg-primary group-data-[variant=pill]/tabs:aria-selected:text-primary-foreground group-data-[variant=pill]/tabs:aria-selected:shadow-none group-data-[variant=underline]/tabs:rounded-none group-data-[variant=underline]/tabs:bg-transparent group-data-[variant=underline]/tabs:shadow-none group-data-[variant=underline]/tabs:border-b-[3px] group-data-[variant=underline]/tabs:border-transparent group-data-[variant=underline]/tabs:px-4 group-data-[variant=underline]/tabs:py-3 group-data-[variant=underline]/tabs:-mb-px group-data-[variant=underline]/tabs:text-muted-foreground group-data-[variant=underline]/tabs:hover:text-foreground group-data-[variant=underline]/tabs:aria-selected:bg-transparent group-data-[variant=underline]/tabs:aria-selected:shadow-none group-data-[variant=underline]/tabs:aria-selected:border-b-primary group-data-[variant=underline]/tabs:aria-selected:text-primary group-data-[variant=underline]/tabs:aria-selected:font-bold",
      variants: {},
      defaults: {}
    }
  },
  tags_input: {
    control: {
      base: "flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
      variants: {},
      defaults: {}
    },
    error: {
      base: "text-sm font-medium text-destructive",
      variants: {},
      defaults: {}
    },
    input: {
      base: "flex-1 min-w-[6rem] bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
      variants: {},
      defaults: {}
    },
    item: {
      base: "inline-flex items-center gap-1 rounded bg-secondary px-2 py-0.5 text-xs data-[highlighted]:bg-secondary/80 data-[disabled]:opacity-50"
    },
    item_delete: {
      base: "ml-0.5 leading-none opacity-70 hover:opacity-100"
    },
    item_input: {
      base: "bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring w-20"
    },
    label: {
      base: "text-sm font-medium leading-none",
      variants: {},
      defaults: {}
    },
    root: {
      base: "flex flex-col gap-2",
      variants: {},
      defaults: {}
    }
  },
  textarea: {
    root: {
      base: "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:ring-destructive",
      variants: {},
      defaults: {}
    }
  },
  toast: {
    close: {
      base: "shrink-0 rounded-md p-1 text-current opacity-70 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    },
    root: {
      base: "pointer-events-auto w-full select-none overflow-hidden rounded-md border border-input p-4 shadow-md transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:opacity-100 data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
      variants: {
        appearance: {
          info: "bg-background text-foreground",
          success: "bg-primary text-primary-foreground",
          destructive: "bg-destructive text-destructive-foreground"
        }
      },
      defaults: {
        appearance: "info"
      }
    },
    toaster: {
      base: "fixed z-50 w-96 max-w-[calc(100vw-2rem)] h-fit pointer-events-none list-none p-0 m-0"
    },
    toaster_placement: {
      variants: {
        value: {
          top_left: "top-4 left-4",
          top_center: "top-4 left-1/2 -translate-x-1/2",
          top_right: "top-4 right-4",
          bottom_left: "bottom-4 left-4",
          bottom_center: "bottom-4 left-1/2 -translate-x-1/2",
          bottom_right: "bottom-4 right-4"
        }
      }
    }
  },
  toggle: {
    root: {
      base: "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
      variants: {
        appearance: {
          default: "bg-transparent hover:bg-muted hover:text-muted-foreground",
          outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground"
        },
        size: {
          default: "h-10 px-3",
          sm: "h-9  px-2.5",
          lg: "h-11 px-5"
        }
      },
      defaults: {
        appearance: "default",
        size: "default"
      }
    }
  },
  toggle_group: {
    item: {
      base: "inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-2.5 transition-colors motion-reduce:transition-none hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
      variants: {},
      defaults: {}
    },
    root: {
      base: "inline-flex items-center gap-1 rounded-md",
      variants: {},
      defaults: {}
    }
  },
  tooltip: {
    content: {
      base: "z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground shadow-md transition-opacity duration-150 ease-out motion-reduce:transition-none data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=closed]:pointer-events-none",
      variants: {},
      defaults: {}
    },
    positioner: {
      base: "z-50 pointer-events-none"
    }
  },
  tree_view: {
    branch_indicator: {
      base: "transition-transform motion-reduce:transition-none group-data-[state=open]:rotate-90"
    },
    branch_trigger: {
      base: "grid h-4 w-4 place-items-center text-muted-foreground"
    },
    checkbox: {
      base: "grid h-4 w-4 shrink-0 place-items-center rounded border border-input text-primary-foreground group/cb data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:border-primary"
    },
    item_indicator: {
      base: "ml-auto hidden text-foreground group-data-[selected]:block"
    },
    label: {
      base: "mb-1 px-2 font-medium"
    },
    root: {
      base: "w-full text-sm text-foreground",
      variants: {},
      defaults: {}
    },
    root_indent_base: {
      base: "flex items-center gap-1.5 pl-[var(--wabi-tv-pad)]"
    },
    root_row_base: {
      base: "group rounded-md py-1 pr-2 cursor-pointer outline-none hover:bg-accent hover:text-accent-foreground data-[selected]:bg-accent data-[selected]:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring"
    }
  }
}, Ne = (e, r) => {
  const o = new Array(e.length + r.length);
  for (let t = 0; t < e.length; t++)
    o[t] = e[t];
  for (let t = 0; t < r.length; t++)
    o[e.length + t] = r[t];
  return o;
}, Ve = (e, r) => ({
  classGroupId: e,
  validator: r
}), xe = (e = /* @__PURE__ */ new Map(), r = null, o) => ({
  nextPart: e,
  validators: r,
  classGroupId: o
}), H = "-", me = [], Fe = "arbitrary..", Be = (e) => {
  const r = qe(e), {
    conflictingClassGroups: o,
    conflictingClassGroupModifiers: t
  } = e;
  return {
    getClassGroupId: (s) => {
      if (s.startsWith("[") && s.endsWith("]"))
        return $e(s);
      const f = s.split(H), p = f[0] === "" && f.length > 1 ? 1 : 0;
      return ye(f, p, r);
    },
    getConflictingClassGroupIds: (s, f) => {
      if (f) {
        const p = t[s], u = o[s];
        return p ? u ? Ne(u, p) : p : u || me;
      }
      return o[s] || me;
    }
  };
}, ye = (e, r, o) => {
  if (e.length - r === 0)
    return o.classGroupId;
  const l = e[r], c = o.nextPart.get(l);
  if (c) {
    const u = ye(e, r + 1, c);
    if (u) return u;
  }
  const s = o.validators;
  if (s === null)
    return;
  const f = r === 0 ? e.join(H) : e.slice(r).join(H), p = s.length;
  for (let u = 0; u < p; u++) {
    const g = s[u];
    if (g.validator(f))
      return g.classGroupId;
  }
}, $e = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const r = e.slice(1, -1), o = r.indexOf(":"), t = r.slice(0, o);
  return t ? Fe + t : void 0;
})(), qe = (e) => {
  const {
    theme: r,
    classGroups: o
  } = e;
  return Ue(o, r);
}, Ue = (e, r) => {
  const o = xe();
  for (const t in e) {
    const l = e[t];
    ne(l, o, t, r);
  }
  return o;
}, ne = (e, r, o, t) => {
  const l = e.length;
  for (let c = 0; c < l; c++) {
    const s = e[c];
    De(s, r, o, t);
  }
}, De = (e, r, o, t) => {
  if (typeof e == "string") {
    Ye(e, r, o);
    return;
  }
  if (typeof e == "function") {
    Qe(e, r, o, t);
    return;
  }
  Xe(e, r, o, t);
}, Ye = (e, r, o) => {
  const t = e === "" ? r : we(r, e);
  t.classGroupId = o;
}, Qe = (e, r, o, t) => {
  if (Je(e)) {
    ne(e(t), r, o, t);
    return;
  }
  r.validators === null && (r.validators = []), r.validators.push(Ve(o, e));
}, Xe = (e, r, o, t) => {
  const l = Object.entries(e), c = l.length;
  for (let s = 0; s < c; s++) {
    const [f, p] = l[s];
    ne(p, we(r, f), o, t);
  }
}, we = (e, r) => {
  let o = e;
  const t = r.split(H), l = t.length;
  for (let c = 0; c < l; c++) {
    const s = t[c];
    let f = o.nextPart.get(s);
    f || (f = xe(), o.nextPart.set(s, f)), o = f;
  }
  return o;
}, Je = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Ke = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let r = 0, o = /* @__PURE__ */ Object.create(null), t = /* @__PURE__ */ Object.create(null);
  const l = (c, s) => {
    o[c] = s, r++, r > e && (r = 0, t = o, o = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(c) {
      let s = o[c];
      if (s !== void 0)
        return s;
      if ((s = t[c]) !== void 0)
        return l(c, s), s;
    },
    set(c, s) {
      c in o ? o[c] = s : l(c, s);
    }
  };
}, q = "!", ge = ":", He = [], ve = (e, r, o, t, l) => ({
  modifiers: e,
  hasImportantModifier: r,
  baseClassName: o,
  maybePostfixModifierPosition: t,
  isExternal: l
}), Ze = (e) => {
  const {
    prefix: r,
    experimentalParseClassName: o
  } = e;
  let t = (l) => {
    const c = [];
    let s = 0, f = 0, p = 0, u;
    const g = l.length;
    for (let y = 0; y < g; y++) {
      const m = l[y];
      if (s === 0 && f === 0) {
        if (m === ge) {
          c.push(l.slice(p, y)), p = y + 1;
          continue;
        }
        if (m === "/") {
          u = y;
          continue;
        }
      }
      if (m === "[") s++;
      else if (m === "]") s--;
      else if (m === "(") f++;
      else if (m === ")") f--;
      else if (m === "\\") y++;
      else if (m === '"' || m === "'")
        for (; ++y < g; ) {
          const h = l[y];
          if (h === "\\") y++;
          else if (h === m) break;
        }
    }
    const v = c.length === 0 ? l : l.slice(p);
    let P = v, _ = !1;
    v.endsWith(q) ? (P = v.slice(0, -1), _ = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      v.startsWith(q) && (P = v.slice(1), _ = !0)
    );
    const N = _ && v.startsWith(q) ? q.length : 0, A = u && u > p ? u - p - N : void 0;
    return ve(c, _, P, A);
  };
  if (r) {
    const l = r + ge, c = t;
    t = (s) => s.startsWith(l) ? c(s.slice(l.length)) : ve(He, !1, s, void 0, !0);
  }
  if (o) {
    const l = t;
    t = (c) => o({
      className: c,
      parseClassName: l
    });
  }
  return t;
}, et = (e) => {
  const r = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((o, t) => {
    r.set(o, 1e6 + t);
  }), (o) => {
    const t = [];
    let l = [];
    for (let c = 0; c < o.length; c++) {
      const s = o[c], f = s[0] === "[", p = r.has(s);
      f || p ? (l.length > 0 && (l.sort(), t.push(...l), l = []), t.push(s)) : l.push(s);
    }
    return l.length > 0 && (l.sort(), t.push(...l)), t;
  };
}, tt = (e) => ({
  cache: Ke(e.cacheSize),
  parseClassName: Ze(e),
  sortModifiers: et(e),
  postfixLookupClassGroupIds: ot(e),
  ...Be(e)
}), ot = (e) => {
  const r = /* @__PURE__ */ Object.create(null), o = e.postfixLookupClassGroups;
  if (o)
    for (let t = 0; t < o.length; t++)
      r[o[t]] = !0;
  return r;
}, rt = /\s+/, at = (e, r) => {
  const {
    parseClassName: o,
    getClassGroupId: t,
    getConflictingClassGroupIds: l,
    sortModifiers: c,
    postfixLookupClassGroupIds: s
  } = r, f = [], p = e.trim().split(rt);
  let u = "";
  for (let g = p.length - 1; g >= 0; g -= 1) {
    const v = p[g], {
      isExternal: P,
      modifiers: _,
      hasImportantModifier: N,
      baseClassName: A,
      maybePostfixModifierPosition: y
    } = o(v);
    if (P) {
      u = v + (u.length > 0 ? " " + u : u);
      continue;
    }
    let m = !!y, h;
    if (m) {
      const M = A.substring(0, y);
      h = t(M);
      const i = h && s[h] ? t(A) : void 0;
      i && i !== h && (h = i, m = !1);
    } else
      h = t(A);
    if (!h) {
      if (!m) {
        u = v + (u.length > 0 ? " " + u : u);
        continue;
      }
      if (h = t(A), !h) {
        u = v + (u.length > 0 ? " " + u : u);
        continue;
      }
      m = !1;
    }
    const L = _.length === 0 ? "" : _.length === 1 ? _[0] : c(_).join(":"), T = N ? L + q : L, S = T + h;
    if (f.indexOf(S) > -1)
      continue;
    f.push(S);
    const R = l(h, m);
    for (let M = 0; M < R.length; ++M) {
      const i = R[M];
      f.push(T + i);
    }
    u = v + (u.length > 0 ? " " + u : u);
  }
  return u;
}, nt = (...e) => {
  let r = 0, o, t, l = "";
  for (; r < e.length; )
    (o = e[r++]) && (t = ke(o)) && (l && (l += " "), l += t);
  return l;
}, ke = (e) => {
  if (typeof e == "string")
    return e;
  let r, o = "";
  for (let t = 0; t < e.length; t++)
    e[t] && (r = ke(e[t])) && (o && (o += " "), o += r);
  return o;
}, st = (e, ...r) => {
  let o, t, l, c;
  const s = (p) => {
    const u = r.reduce((g, v) => v(g), e());
    return o = tt(u), t = o.cache.get, l = o.cache.set, c = f, f(p);
  }, f = (p) => {
    const u = t(p);
    if (u)
      return u;
    const g = at(p, o);
    return l(p, g), g;
  };
  return c = s, (...p) => c(nt(...p));
}, it = [], x = (e) => {
  const r = (o) => o[e] || it;
  return r.isThemeGetter = !0, r.themeKey = e, r;
}, ze = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, _e = /^\((?:(\w[\w-]*):)?(.+)\)$/i, lt = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, dt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ct = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, ut = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, je = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, bt = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, ft = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, pt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, E = (e) => lt.test(e), b = (e) => !!e && !Number.isNaN(Number(e)), I = (e) => !!e && Number.isInteger(Number(e)), ae = (e) => e.endsWith("%") && b(e.slice(0, -1)), G = (e) => dt.test(e), Ce = () => !0, mt = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (ct.test(e) || ut.test(e)) && !je.test(e)
), gt = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  bt.test(e) && !je.test(e)
), se = () => !1, vt = (e) => ft.test(e), ht = (e) => pt.test(e), xt = (e) => !a(e) && !n(e), yt = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), wt = (e) => O(e, Re, se), a = (e) => ze.test(e), F = (e) => O(e, Ie, mt), kt = (e) => O(e, Pe, gt), zt = (e) => O(e, Gt, b), _t = (e) => O(e, Ge, Ce), jt = (e) => O(e, Me, se), Ct = (e) => O(e, Ae, se), At = (e) => O(e, Se, ht), J = (e) => O(e, Oe, vt), n = (e) => _e.test(e), $ = (e) => W(e, Ie), St = (e) => W(e, Pe, !0), Rt = (e) => W(e, Me), he = (e) => W(e, Ae), It = (e) => W(e, Re), Pt = (e) => W(e, Se), K = (e) => W(e, Oe, !0), Mt = (e) => W(e, Ge, !0), O = (e, r, o) => {
  const t = ze.exec(e);
  return t ? t[1] ? r(t[1]) : o(t[2]) : !1;
}, W = (e, r, o = !1) => {
  const t = _e.exec(e);
  return t ? t[1] ? r(t[1]) : o : !1;
}, Ae = (e) => e === "position" || e === "percentage", Se = (e) => e === "image" || e === "url", Re = (e) => e === "length" || e === "size" || e === "bg-size", Ie = (e) => e === "length", Pe = (e) => e !== "color", Gt = (e) => e === "number", Me = (e) => e === "family-name", Ge = (e) => e === "number" || e === "weight", Oe = (e) => e === "shadow", Ot = () => {
  const e = x("color"), r = x("font"), o = x("text"), t = x("font-weight"), l = x("tracking"), c = x("leading"), s = x("breakpoint"), f = x("container"), p = x("spacing"), u = x("radius"), g = x("shadow"), v = x("inset-shadow"), P = x("text-shadow"), _ = x("drop-shadow"), N = x("blur"), A = x("perspective"), y = x("aspect"), m = x("ease"), h = x("animate"), L = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], T = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], S = () => [...T(), n, a], R = () => ["auto", "hidden", "clip", "visible", "scroll"], M = () => ["auto", "contain", "none"], i = () => [n, a, p], j = () => [E, "full", "auto", ...i()], ie = () => [I, "none", "subgrid", n, a], le = () => ["auto", {
    span: ["full", I, n, a]
  }, I, n, a], U = () => [I, "auto", n, a], de = () => ["auto", "min", "max", "fr", b, n, a], Z = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], B = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], C = () => ["auto", ...i()], V = () => [E, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...i()], ee = () => [f, E, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...i()], te = () => [E, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...i()], d = () => [e, n, a], ce = () => [...T(), he, Ct, {
    position: [n, a]
  }], ue = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], be = () => ["auto", "cover", "contain", It, wt, {
    size: [n, a]
  }], oe = () => [ae, $, F], k = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    u,
    n,
    a
  ], z = () => ["", b, $, F], D = () => ["solid", "dashed", "dotted", "double"], fe = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], w = () => [b, ae, St, kt], pe = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    N,
    n,
    a
  ], Y = () => ["none", b, n, a], Q = () => ["none", b, n, a], re = () => [b, n, a], X = () => [E, "full", ...i()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [G],
      breakpoint: [G],
      color: [Ce],
      container: [G],
      "drop-shadow": [G],
      ease: ["in", "out", "in-out"],
      font: [xt],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [G],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [G],
      shadow: [G],
      spacing: ["px", b],
      text: [G],
      "text-shadow": [G],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", E, a, n, y]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", n, a]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [yt],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [b, "auto", a, n, f]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": L()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": L()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Contain
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      contain: [{
        contain: ["none", "content", "strict", n, a]
      }],
      /**
       * Contain Size
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-size": [{
        contain: ["size", "inline-size"]
      }],
      /**
       * Contain Layout
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-layout": ["contain-layout"],
      /**
       * Contain Paint
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-paint": ["contain-paint"],
      /**
       * Contain Style
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-style": ["contain-style"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: S()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: R()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": R()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": R()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: M()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": M()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": M()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: j()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": j()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": j()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": j(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: j()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": j(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: j()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": j()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": j()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: j()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: j()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: j()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: j()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [I, "auto", n, a]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [E, "full", "auto", f, ...i()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [b, E, "auto", "initial", "none", n, a]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", b, n, a]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", b, n, a]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [I, "first", "last", "none", n, a]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": ie()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: le()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": U()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": U()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": ie()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: le()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": U()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": U()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": de()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": de()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: i()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": i()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": i()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...Z(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...B(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...B()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...Z()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...B(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...B(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": Z()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...B(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...B()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: i()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: i()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: i()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: i()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: i()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: i()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: i()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: i()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: i()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: i()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: i()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: C()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: C()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: C()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: C()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: C()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: C()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: C()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: C()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: C()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: C()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: C()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": i()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": i()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: V()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...ee()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...ee()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...ee()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...te()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...te()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...te()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [f, "screen", ...V()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          f,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...V()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          f,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [s]
          },
          ...V()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...V()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...V()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...V()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", o, $, F]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [t, Mt, _t]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", ae, n, a]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Rt, jt, r]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [n, a]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [l, n, a]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [b, "none", n, a]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          c,
          ...i()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", n, a]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", n, a]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: d()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: d()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...D(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [b, "from-font", "auto", $, he, F]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: d()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [b, "auto", n, a]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["text-ellipsis", "text-clip"],
      /**
       * Truncate
       * @see https://tailwindcss.com/docs/text-overflow
       */
      truncate: ["truncate"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: i()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [I, n, a]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", n, a]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", n, a]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: ce()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ue()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: be()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, I, n, a],
          radial: ["", n, a],
          conic: ["", I, n, a]
        }, Pt, At]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: d()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: oe()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: oe()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: oe()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: d()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: d()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: d()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: k()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": k()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": k()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": k()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": k()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": k()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": k()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": k()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": k()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": k()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": k()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": k()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": k()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": k()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": k()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: z()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": z()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": z()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": z()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": z()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": z()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": z()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": z()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": z()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": z()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": z()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": z()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": z()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...D(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...D(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: d()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": d()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": d()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": d()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": d()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": d()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": d()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": d()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": d()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": d()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": d()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: d()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...D(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [b, n, a]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", b, $, F]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: d()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          g,
          K,
          J
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: d()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", v, K, J]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": d()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: z()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: d()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [b, F]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": d()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": z()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": d()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", P, K, J]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": d()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [b, n, a]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...fe(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": fe()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [b, n, a]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": w()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": w()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": d()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": d()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": w()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": w()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": d()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": d()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": w()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": w()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": d()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": d()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": w()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": w()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": d()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": d()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": w()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": w()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": d()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": d()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": w()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": w()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": d()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": d()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": w()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": w()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": d()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": d()
      }],
      "mask-image-radial": [{
        "mask-radial": [n, a]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": w()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": w()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": d()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": d()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": S()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [b, n, a]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": w()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": w()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": d()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": d()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: ce()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: ue()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: be()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", n, a]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          n,
          a
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: pe()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [b, n, a]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [b, n, a]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          _,
          K,
          J
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": d()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", b, n, a]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [b, n, a]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", b, n, a]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [b, n, a]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", b, n, a]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          n,
          a
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": pe()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [b, n, a]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [b, n, a]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", b, n, a]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [b, n, a]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", b, n, a]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [b, n, a]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [b, n, a]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", b, n, a]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": i()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": i()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": i()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", n, a]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [b, "initial", n, a]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", m, n, a]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [b, n, a]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", h, n, a]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [A, n, a]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": S()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: Y()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": Y()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": Y()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": Y()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: Q()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": Q()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": Q()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": Q()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: re()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": re()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": re()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [n, a, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: S()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Transform Box
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "transform-box": [{
        transform: ["content", "border", "fill", "stroke", "view"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: X()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": X()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": X()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": X()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Translate 3D
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "translate-3d": ["translate-3d"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [I, n, a]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: d()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: d()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", n, a]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": d()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": d()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": i()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": i()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": i()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": i()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": i()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": i()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": i()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": i()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": i()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": i()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": i()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": i()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": i()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": i()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": i()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": i()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": i()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": i()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": i()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": i()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": i()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": i()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", n, a]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...d()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [b, $, F, zt]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...d()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
      truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
      "translate-x": ["translate-none"],
      "translate-y": ["translate-none"],
      "translate-z": ["translate-none"],
      // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
      "translate-3d": ["translate-none"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
      "contain-size": ["contain"],
      "contain-layout": ["contain"],
      "contain-paint": ["contain"],
      "contain-style": ["contain"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, Lt = /* @__PURE__ */ st(Ot);
function Tt(...e) {
  return Lt(Le(e)) || void 0;
}
function Et(e, r = {}) {
  const o = r, t = [e.base];
  for (const [l, c] of Object.entries(e.variants)) {
    const s = c[o[l] ?? e.defaults[l] ?? ""];
    s && t.push(s);
  }
  return t.filter(Boolean).join(" ");
}
function Wt(...e) {
  return We(
    ...e.map((r) => Object.fromEntries(Object.entries(r ?? {}).filter(([, o]) => o !== void 0)))
  );
}
function Ft(e, r, o = {}) {
  const { recipe: t, props: l, emits: c, defaults: s, setup: f } = o, p = Object.keys(t?.variants ?? {});
  return Te({
    name: `Wabi${e}`,
    inheritAttrs: !1,
    props: { ...Object.fromEntries(p.map((g) => [g, String])), ...l, as: null },
    emits: c,
    setup(g, { attrs: v, emit: P, expose: _, slots: N }) {
      const A = f?.(g, { attrs: v, emit: P, expose: _ });
      return () => {
        const y = (R) => N.default?.(R), m = A?.(y) ?? {}, h = m.forwarded ? Object.fromEntries(Object.entries(v).filter(([R]) => !m.forwarded.includes(R))) : v, L = g.as ?? m.tag ?? r, T = m.children === void 0 ? y() : m.children, S = Ee(
          L,
          {
            ...Wt(s, h, m.attrs),
            class: Tt(t && Et(t, g), m.class, h.class)
          },
          typeof L == "string" ? T : { default: () => T }
        );
        return m.wrap ? m.wrap(S) : S;
      };
    }
  });
}
export {
  Et as a,
  Tt as c,
  Wt as m,
  Ft as p,
  Vt as r
};
