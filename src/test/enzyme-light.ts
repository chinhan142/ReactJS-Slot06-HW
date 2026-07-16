import React from 'react';
import { renderToString } from 'react-dom/server';

export interface Wrapper {
  find(selector: string): Wrapper;
  exists(): boolean;
  text(): string;
  length: number;
  at(index: number): Wrapper;
}

class LightWrapper implements Wrapper {
  nodes: any[];
  constructor(nodes: any | any[]) {
    this.nodes = Array.isArray(nodes) ? nodes : [nodes];
  }

  get length() {
    return this.nodes.length;
  }

  find(selector: string): Wrapper {
    let found: any[] = [];
    this.nodes.forEach(node => {
      found = found.concat(findInJsxTree(node, selector));
    });
    return new LightWrapper(found);
  }

  exists(): boolean {
    return this.nodes.length > 0;
  }

  text(): string {
    return this.nodes.map(n => getTextFromJsx(n)).join('');
  }

  at(index: number): Wrapper {
    if (index < 0 || index >= this.nodes.length) {
      return new LightWrapper([]);
    }
    return new LightWrapper(this.nodes[index]);
  }
}

class DomWrapper implements Wrapper {
  element: HTMLElement | Element;
  constructor(element: HTMLElement | Element) {
    this.element = element;
  }

  get length() {
    return this.element ? 1 : 0;
  }

  find(selector: string): Wrapper {
    const elements = this.element.querySelectorAll(selector);
    return new DomWrapperList(Array.from(elements));
  }

  exists(): boolean {
    return !!this.element;
  }

  text(): string {
    return this.element.textContent || '';
  }

  at(index: number): Wrapper {
    return this;
  }
}

class DomWrapperList implements Wrapper {
  elements: Element[];
  constructor(elements: Element[]) {
    this.elements = elements;
  }

  get length() {
    return this.elements.length;
  }

  find(selector: string): Wrapper {
    let found: Element[] = [];
    this.elements.forEach(el => {
      const sub = el.querySelectorAll(selector);
      found = found.concat(Array.from(sub));
    });
    return new DomWrapperList(found);
  }

  exists(): boolean {
    return this.elements.length > 0;
  }

  text(): string {
    return this.elements.map(el => el.textContent || '').join('');
  }

  at(index: number): Wrapper {
    if (index < 0 || index >= this.elements.length) {
      return new DomWrapperList([]);
    }
    return new DomWrapper(this.elements[index]);
  }
}

function findInJsxTree(node: any, selector: string): any[] {
  if (!node || typeof node !== 'object') return [];
  let results: any[] = [];

  if (node.type) {
    let typeName = '';
    if (typeof node.type === 'string') {
      typeName = node.type;
    } else if (typeof node.type === 'function') {
      typeName = node.type.name || node.type.displayName || '';
    }

    if (typeName.toLowerCase() === selector.toLowerCase()) {
      results.push(node);
    }
  }

  if (node.props && node.props.children) {
    React.Children.forEach(node.props.children, child => {
      results = results.concat(findInJsxTree(child, selector));
    });
  }
  return results;
}

function getTextFromJsx(node: any): string {
  if (!node) return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (node.props && node.props.children) {
    let text = '';
    React.Children.forEach(node.props.children, child => {
      text += getTextFromJsx(child);
    });
    return text;
  }
  return '';
}

export function shallow(node: React.ReactElement): Wrapper {
  if (node && typeof node.type === 'function') {
    const rendered = (node.type as Function)(node.props);
    return new LightWrapper(rendered);
  }
  return new LightWrapper(node);
}

export function mount(node: React.ReactElement): Wrapper {
  const html = renderToString(node);
  const container = document.createElement('div');
  container.innerHTML = html;
  return new DomWrapper(container);
}
