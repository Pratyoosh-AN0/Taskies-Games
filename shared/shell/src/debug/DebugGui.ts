import type GUI from 'lil-gui';

/**
 * Dev-only wrapper around dynamically imported `lil-gui`.
 * Tags its DOM root with `data-ui-control` so dragging sliders never triggers
 * game pointer inputs.
 */
export class DebugGui {
  private gui: GUI | null = null;
  private visible = true;

  async init(title: string): Promise<GUI> {
    const { default: GuiClass } = await import('lil-gui');
    const gui = new GuiClass({ title });
    gui.domElement.setAttribute('data-ui-control', '');
    gui.domElement.style.zIndex = '20';
    this.gui = gui;
    return gui;
  }

  isOpen(): boolean {
    return this.gui !== null && this.visible;
  }

  setVisible(visible: boolean): void {
    this.visible = visible;
    if (this.gui) {
      this.gui.domElement.style.display = visible ? '' : 'none';
    }
  }

  toggle(): boolean {
    this.setVisible(!this.visible);
    return this.visible;
  }

  dispose(): void {
    if (this.gui) {
      this.gui.destroy();
      this.gui = null;
    }
  }
}
