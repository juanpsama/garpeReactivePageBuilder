import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

const defaultTheme = {
  primary: '#2563eb',
  secondary: '#f97316',
  background: '#ffffff',
  text: '#1f2937',
  font: 'Inter',
  radius: 12,
  shadow: '0 1px 3px rgba(0,0,0,0.1)',
  spacing: 16,
}

const initialState = {
  theme: { ...defaultTheme },
  pages: [
    {
      id: uuidv4(),
      name: 'Home',
      widgets: [
        {
          id: uuidv4(),
          type: 'navbar',
          parentId: null,
          props: {
            logo: 'MySite',
            links: ['Home', 'About', 'Contact'],
            bgColor: '#ffffff',
            textColor: '#1f2937',
          },
        },
        {
          id: uuidv4(),
          type: 'hero',
          parentId: null,
          props: {
            title: 'Build Beautiful Websites',
            subtitle: 'Drag, drop, and deploy. No coding required.',
            bgColor: '#f8fafc',
            textColor: '#1f2937',
            align: 'center',
          },
        },
      ],
    },
  ],
  selectedWidget: null,
  selectedPage: 0,
  previewMode: false,
  responsiveMode: 'desktop',
  clipboard: null,
}

export const useBuilderStore = create((set, get) => ({
  ...initialState,

  setTheme: (theme) => set((s) => ({ theme: { ...s.theme, ...theme } })),

  addPage: (name) =>
    set((s) => ({
      pages: [...s.pages, { id: uuidv4(), name, widgets: [] }],
      selectedPage: s.pages.length,
    })),

  removePage: (index) =>
    set((s) => {
      const pages = s.pages.filter((_, i) => i !== index)
      return {
        pages: pages.length ? pages : [{ id: uuidv4(), name: 'Home', widgets: [] }],
        selectedPage: Math.min(s.selectedPage, pages.length - 1),
      }
    }),

  selectPage: (index) => set({ selectedPage: index, selectedWidget: null }),

  addWidget: (type, pageIndex, dropIndex, parentId) =>
    set((s) => {
      const pages = [...s.pages]
      const page = { ...pages[pageIndex] }
      const defaults = getWidgetDefaults(type)
      const newWidget = { id: uuidv4(), type, parentId: parentId || null, props: { ...defaults } }
      const widgets = [...page.widgets]
      const idx = dropIndex ?? widgets.length
      widgets.splice(idx, 0, newWidget)
      page.widgets = widgets
      pages[pageIndex] = page
      return { pages }
    }),

  addChildWidget: (parentId, type, columnIndex) =>
    set((s) => {
      for (let pi = 0; pi < s.pages.length; pi++) {
        const page = { ...s.pages[pi] }
        const parentIdx = page.widgets.findIndex((w) => w.id === parentId)
        if (parentIdx === -1) continue
        const defaults = getWidgetDefaults(type)
        const newWidget = {
          id: uuidv4(),
          type,
          parentId,
          column: columnIndex != null ? columnIndex : null,
          props: { ...defaults },
        }
        const widgets = [...page.widgets]
        widgets.push(newWidget)
        page.widgets = widgets
        const pages = [...s.pages]
        pages[pi] = page
        return { pages }
      }
      return s
    }),

  updateWidgetProps: (widgetId, props) =>
    set((s) => ({
      pages: s.pages.map((page) => ({
        ...page,
        widgets: page.widgets.map((w) =>
          w.id === widgetId ? { ...w, props: { ...w.props, ...props } } : w
        ),
      })),
    })),

  selectWidget: (widgetId) => set({ selectedWidget: widgetId }),

  removeWidget: (widgetId) =>
    set((s) => ({
      pages: s.pages.map((page) => ({
        ...page,
        widgets: page.widgets.filter((w) => w.id !== widgetId && w.parentId !== widgetId),
      })),
      selectedWidget: s.selectedWidget === widgetId ? null : s.selectedWidget,
    })),

  reorderWidgets: (pageIndex, from, to) =>
    set((s) => {
      const pages = [...s.pages]
      const page = { ...pages[pageIndex] }
      const widgets = [...page.widgets]
      const [removed] = widgets.splice(from, 1)
      widgets.splice(to, 0, removed)
      page.widgets = widgets
      pages[pageIndex] = page
      return { pages }
    }),

  duplicateWidget: (widgetId) =>
    set((s) => {
      for (const page of s.pages) {
        const idx = page.widgets.findIndex((w) => w.id === widgetId)
        if (idx !== -1) {
          const original = page.widgets[idx]
          const clone = {
            ...original,
            id: uuidv4(),
            props: JSON.parse(JSON.stringify(original.props)),
          }
          const widgets = [...page.widgets]
          widgets.splice(idx + 1, 0, clone)
          return {
            pages: s.pages.map((p) => (p.id === page.id ? { ...page, widgets } : p)),
          }
        }
      }
      return s
    }),

  togglePreview: () => set((s) => ({ previewMode: !s.previewMode })),

  setResponsiveMode: (mode) => set({ responsiveMode: mode }),

  getChildWidgets: (parentId) => {
    for (const page of get().pages) {
      const children = page.widgets.filter((w) => w.parentId === parentId)
      if (children.length || page.widgets.some((w) => w.id === parentId)) return children
    }
    return []
  },

  loadConfig: (config) =>
    set((s) => ({
      theme: { ...s.theme, ...config.theme },
      pages: config.pages.map((p) => ({
        id: p.id || uuidv4(),
        name: p.name,
        widgets: p.widgets.map((w) => ({
          id: w.id || uuidv4(),
          type: w.type,
          parentId: w.parentId || null,
          column: w.column ?? null,
          props: { ...getWidgetDefaults(w.type), ...w.props },
        })),
      })),
      selectedPage: 0,
      selectedWidget: null,
    })),

  getConfig: () => {
    const s = get()
    return {
      theme: s.theme,
      pages: s.pages.map((p) => ({
        name: p.name,
        widgets: p.widgets.map((w) => ({
          type: w.type,
          parentId: w.parentId,
          column: w.column,
          props: w.props,
        })),
      })),
    }
  },

  reset: () => set(initialState),
}))

function getWidgetDefaults(type) {
  const defaults = {
    navbar: {
      logo: 'Logo',
      links: ['Link 1', 'Link 2'],
      bgColor: '#ffffff',
      textColor: '#1f2937',
      sticky: false,
    },
    hero: {
      title: 'Hero Title',
      subtitle: 'Hero subtitle goes here',
      bgColor: '#f8fafc',
      textColor: '#1f2937',
      align: 'center',
      padding: 80,
      actions: [
        { text: 'Get Started', bgColor: '#2563eb', textColor: '#ffffff', radius: 8 },
        { text: 'Learn More', bgColor: 'transparent', textColor: '#1f2937', radius: 8 },
      ],
    },
    button: {
      text: 'Click Me',
      variant: 'primary',
      size: 'md',
      fullWidth: false,
      bgColor: '#2563eb',
      textColor: '#ffffff',
      radius: 8,
    },
    card: {
      title: 'Card Title',
      content: 'Card content goes here.',
      bgColor: '#ffffff',
      textColor: '#1f2937',
      image: '',
      padding: 24,
    },
    image: {
      src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800',
      alt: 'Image',
      width: '100%',
      height: 'auto',
      radius: 8,
    },
    text: {
      content: 'Lorem ipsum dolor sit amet.',
      color: '#1f2937',
      size: 16,
      align: 'left',
      weight: 400,
    },
    heading: {
      content: 'Heading Text',
      level: 'h2',
      color: '#1f2937',
      align: 'left',
    },
    container: {
      bgColor: 'transparent',
      padding: 24,
      maxWidth: 1200,
    },
    footer: {
      text: '© 2024 MySite. All rights reserved.',
      bgColor: '#1f2937',
      textColor: '#ffffff',
      links: ['Privacy', 'Terms'],
    },
    columns: {
      columns: 2,
      gap: 24,
      bgColor: 'transparent',
    },
    flex: {
      direction: 'row',
      wrap: 'wrap',
      justify: 'flex-start',
      align: 'stretch',
      gap: 16,
      padding: 16,
      bgColor: 'transparent',
    },
    spacer: {
      height: 32,
    },
    divider: {
      color: '#e5e7eb',
      thickness: 1,
    },
    gallery: {
      images: [
        'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
        'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400',
      ],
      columns: 3,
      gap: 16,
      radius: 8,
    },
    testimonials: {
      items: [
        { name: 'Jane Doe', role: 'CEO', text: 'Amazing product!', avatar: '' },
        { name: 'John Smith', role: 'Designer', text: 'Really love using this.', avatar: '' },
      ],
      bgColor: '#f8fafc',
    },
    pricing: {
      items: [
        { name: 'Basic', price: '$9', features: ['Feature 1', 'Feature 2'], cta: 'Get Started', popular: false },
        { name: 'Pro', price: '$29', features: ['Feature 1', 'Feature 2', 'Feature 3'], cta: 'Get Started', popular: true },
      ],
    },
    features: {
      items: [
        { title: 'Feature 1', description: 'Description 1', icon: '⚡' },
        { title: 'Feature 2', description: 'Description 2', icon: '🎨' },
        { title: 'Feature 3', description: 'Description 3', icon: '🚀' },
      ],
      columns: 3,
    },
    contactForm: {
      email: 'hello@example.com',
      bgColor: '#ffffff',
      fields: ['name', 'email', 'message'],
      submitText: 'Send Message',
    },
    faq: {
      items: [
        { question: 'Question 1?', answer: 'Answer 1.' },
        { question: 'Question 2?', answer: 'Answer 2.' },
      ],
    },
    logoCloud: {
      logos: [
        'https://via.placeholder.com/120x40?text=Logo1',
        'https://via.placeholder.com/120x40?text=Logo2',
        'https://via.placeholder.com/120x40?text=Logo3',
      ],
    },
    video: {
      src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      width: '100%',
      height: 400,
    },
    iconList: {
      items: [
        { icon: '✓', text: 'Item 1' },
        { icon: '✓', text: 'Item 2' },
        { icon: '✓', text: 'Item 3' },
      ],
      color: '#2563eb',
    },
  }
  return defaults[type] || {}
}
