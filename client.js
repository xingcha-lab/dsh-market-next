window.__ModuleLoader__.load({
  id: "dsh-market-next",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
    "use strict";
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all) => {
      for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
          if (!__hasOwnProp.call(to, key) && key !== except)
            __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

    // src/bundle.tsx
    var bundle_exports = {};
    __export(bundle_exports, {
      NS: () => NS,
      SIDEBAR_ORDER: () => SIDEBAR_ORDER,
      apply: () => apply,
      inject: () => inject
    });
    module.exports = __toCommonJS(bundle_exports);
    var import_react23 = require("react");

    // src/styles/market.css
    var market_default = ".dsh-market-next--app,.dsh-market-next--app *,.dsh-market-next--app *::before,.dsh-market-next--app *::after{\r\n  box-sizing: border-box;\r\n}\n.dsh-market-next--app{\r\n  display: grid;\r\n  grid-template-columns: 252px minmax(0, 1fr);\r\n  align-items: stretch;\r\n  height: 100%;\r\n  min-height: 0;\r\n  padding: 0;\r\n  gap: 0;\r\n  overflow: hidden;\r\n  background: var(--dshm-bg);\r\n  color: var(--dshm-text);\r\n  font-size: 14px;\r\n  line-height: 1.55;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed{\r\n  grid-template-columns: 68px minmax(0, 1fr);\r\n}\n.dsh-market-next--app .dsm-side{\r\n  position: relative;\r\n  height: 100%;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  padding: 20px 14px 14px;\r\n  background: var(--dshm-surface);\r\n  border-right: 1px solid var(--dshm-line);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-brand{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 2px 8px 20px;\r\n}\n.dsh-market-next--app .dsm-brand-mark{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 8px;\r\n  \r\n  background: var(--dshm-text);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next--app .dsm-brand-text{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-brand-name{\r\n  display: block;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.1em;\r\n  line-height: 1.2;\r\n}\n.dsh-market-next--app .dsm-brand-sub{\r\n  display: block;\r\n  margin-top: 1px;\r\n  font-size: 11px;\r\n  letter-spacing: 0.04em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-rail-toggle{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 28px;\r\n  height: 28px;\r\n  margin-left: auto;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-rail-toggle:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-nav{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  padding-bottom: 14px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-nav-item{\r\n  appearance: none;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  width: 100%;\r\n  height: 36px;\r\n  padding: 0 9px;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 13px;\r\n  color: var(--dshm-text-2);\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-nav-item svg{\r\n  flex: none;\r\n  color: var(--dshm-text-3);\r\n  transition: color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-nav-item:hover{\r\n  background: var(--dshm-bg);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-nav-item:hover svg{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-nav-item.is-active{\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-nav-item.is-active svg{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-nav-item .dsm-nav-heart,.dsh-market-next--app .dsm-nav-item:hover .dsm-nav-heart,.dsh-market-next--app .dsm-nav-item.is-active .dsm-nav-heart{\r\n  color: var(--dshm-heart);\r\n  fill: none;\r\n}\n.dsh-market-next--app .dsm-nav-label{\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next--app .dsm-count{\r\n  margin-left: auto;\r\n  min-width: 16px;\r\n  text-align: right;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  font-weight: 400;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsm-nav-item.is-active .dsm-count{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-side-scroll{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  padding: 14px 0 8px;\r\n  margin: 0 -4px;\r\n  scrollbar-width: thin;\r\n}\n.dsh-market-next--app .dsm-cat-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  padding: 0 12px 6px;\r\n  font-size: 10px;\r\n  letter-spacing: 0.14em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-cats{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1px;\r\n}\n.dsh-market-next--app .dsm-cat{\r\n  appearance: none;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  width: 100%;\r\n  padding: 6px 10px;\r\n  border: 0;\r\n  border-radius: 6px;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-2);\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: background 0.14s ease, color 0.14s ease;\r\n}\n.dsh-market-next--app .dsm-cat:hover{\r\n  background: var(--dshm-bg);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-cat.is-active{\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-cat .dsm-count{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-cat.is-active .dsm-count{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-side-foot{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  padding: 12px 4px 0;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-index-line{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  padding: 0 8px;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-mono{\r\n  font-family: var(--dshm-mono);\r\n  font-variant-numeric: tabular-nums;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next--app .dsm-account{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 9px;\r\n  width: 100%;\r\n  padding: 7px 8px;\r\n  border-radius: 8px;\r\n  color: inherit;\r\n  text-decoration: none;\r\n  text-align: left;\r\n}\n.dsh-market-next--app .dsm-account:hover{\r\n  background: var(--dshm-bg);\r\n}\n.dsh-market-next--app .dsm-avatar{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 26px;\r\n  height: 26px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-avatar-bg);\r\n  border: 1px solid var(--dshm-avatar-border);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-acc-copy{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-acc-name{\r\n  display: block;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  line-height: 1.3;\r\n}\n.dsh-market-next--app .dsm-acc-plan{\r\n  display: block;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next--app .dsm-account > svg{\r\n  flex: none;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-side{\r\n  padding: 20px 10px 14px;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-brand{\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  padding: 2px 0 10px;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-rail-toggle{\r\n  margin: 0 auto;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-brand-text,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-nav-label,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-count,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-side-scroll,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-index-line,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-acc-copy,.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-account > svg{\r\n  display: none;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-nav{\r\n  border-bottom: 0;\r\n  padding-bottom: 6px;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-nav-item{\r\n  justify-content: center;\r\n  gap: 0;\r\n  width: 38px;\r\n  height: 38px;\r\n  margin: 0 auto;\r\n  padding: 0;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-side-foot{\r\n  margin-top: auto;\r\n  padding-top: 12px;\r\n}\n.dsh-market-next--app.dsh-market-next--rail-collapsed .dsm-account{\r\n  justify-content: center;\r\n  padding: 6px 0;\r\n}\n.dsh-market-next--app .dsm-main{\r\n  min-width: 0;\r\n  min-height: 0;\r\n  height: 100%;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\n.dsh-market-next--app .dsm-topbar{\r\n  flex: none;\r\n  position: relative;\r\n  z-index: 20;\r\n  background: var(--dshm-bg);\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-topbar-inner{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  min-height: 68px;\r\n  padding: 14px 32px;\r\n}\n.dsh-market-next--app .dsm-mobile-brand{\r\n  display: none;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.1em;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-mobile-brand .dsm-brand-mark{\r\n  width: 26px;\r\n  height: 26px;\r\n  border-radius: 7px;\r\n}\n.dsh-market-next--app .dsm-search{\r\n  position: relative;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex: 1 1 auto;\r\n  max-width: 440px;\r\n  height: 40px;\r\n  padding: 0 10px;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  transition: border-color 0.16s ease, box-shadow 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-search:focus-within{\r\n  border-color: var(--dshm-accent);\r\n  box-shadow: 0 0 0 3px var(--dshm-focus);\r\n}\n.dsh-market-next--app .dsm-search > svg{\r\n  flex: none;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-search input{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n  height: 100%;\r\n  border: 0;\r\n  outline: 0;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 13px;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-search input::placeholder{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-search input::-webkit-search-cancel-button{\r\n  display: none;\r\n}\n.dsh-market-next--app .dsm-kbd{\r\n  flex: none;\r\n  padding: 2px 5px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-bottom-color: var(--dshm-line-hi);\r\n  border-radius: 4px;\r\n  background: var(--dshm-surface-2);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10px;\r\n  line-height: 1.4;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-search.has-value .dsm-kbd{\r\n  display: none;\r\n}\n.dsh-market-next--app .dsm-search-clear{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 22px;\r\n  height: 22px;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 4px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-search-clear:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-top-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsm-iconbtn{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 36px;\r\n  height: 36px;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-iconbtn:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-iconbtn.is-active{\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-update-alert{\r\n  position: relative;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: none;\r\n  height: 32px;\r\n  padding: 0 8px 0 10px;\r\n  border: 0;\r\n  border-radius: 999px;\r\n  background: var(--dshm-accent);\r\n  color: var(--dshm-bg);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  box-shadow: 0 2px 10px color-mix(in srgb, var(--dshm-accent), transparent 68%);\r\n  transition: transform 0.16s ease, box-shadow 0.16s ease, filter 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-update-alert:hover{\r\n  transform: translateY(-1px);\r\n  filter: brightness(1.06);\r\n  box-shadow: 0 4px 14px color-mix(in srgb, var(--dshm-accent), transparent 58%);\r\n}\n.dsh-market-next--app .dsm-update-alert:active{\r\n  transform: translateY(0);\r\n}\n.dsh-market-next--app .dsm-update-alert:focus-visible{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: 2px;\r\n}\n.dsh-market-next--app .dsm-update-alert::before{\r\n  content: '';\r\n  position: absolute;\r\n  inset: -3px;\r\n  border: 1.5px solid var(--dshm-accent);\r\n  border-radius: inherit;\r\n  opacity: 0;\r\n  pointer-events: none;\r\n  animation: dsm-update-alert-ring 2.8s ease-out infinite;\r\n}\n.dsh-market-next--app .dsm-update-alert-version{\r\n  display: inline-grid;\r\n  place-items: center;\r\n  min-width: 18px;\r\n  height: 18px;\r\n  padding: 0 5px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-bg);\r\n  color: var(--dshm-accent);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  font-weight: 700;\r\n  font-variant-numeric: tabular-nums;\r\n}\n@keyframes dsm-update-alert-ring{\r\n  0% {\r\n    opacity: 0.55;\r\n    transform: scale(1);\r\n  }\r\n  70%,\r\n  100% {\r\n    opacity: 0;\r\n    transform: scale(1.16);\r\n  }\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next--app .dsm-update-alert,.dsh-market-next--app .dsm-update-alert::before{\r\n    animation: none;\r\n    transition: none;\r\n  }}\n.dsh-market-next--app .dsm-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 7px;\r\n  height: 36px;\r\n  padding: 0 14px;\r\n  border: 1px solid transparent;\r\n  border-radius: 8px;\r\n  font: inherit;\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  text-decoration: none;\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, border-color 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-btn--publish{\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-btn--publish:hover{\r\n  background: var(--dshm-btn-hover);\r\n}\n.dsh-market-next--app .dsm-btn--star{\r\n  border-color: var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-btn--star svg{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-btn--star:hover{\r\n  border-color: var(--dshm-accent);\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-btn--black{\r\n  height: 32px;\r\n  min-width: 82px;\r\n  padding: 0 12px;\r\n  border-radius: 7px;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n  font-size: 12px;\r\n}\n.dsh-market-next--app .dsm-btn--black:hover{\r\n  background: var(--dshm-btn-hover);\r\n}\n.dsh-market-next--app .dsm-btn--update{\r\n  height: 32px;\r\n  min-width: 82px;\r\n  padding: 0 12px;\r\n  border-radius: 7px;\r\n  background: var(--dshm-accent);\r\n  color: var(--dshm-surface);\r\n  font-size: 12px;\r\n}\n.dsh-market-next--app .dsm-btn--update:hover{\r\n  background: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-btn--installed{\r\n  height: 32px;\r\n  min-width: 82px;\r\n  padding: 0 12px;\r\n  border-color: var(--dshm-installed-border);\r\n  border-radius: 7px;\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n  font-size: 12px;\r\n  cursor: default;\r\n}\n.dsh-market-next--app .dsm-btn--light{\r\n  height: 38px;\r\n  min-width: 96px;\r\n  padding: 0 16px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-hero-btn-bg);\r\n  color: var(--dshm-hero-btn-fg);\r\n  font-size: 13px;\r\n}\n.dsh-market-next--app .dsm-btn--light:hover{\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-btn--outline{\r\n  height: 38px;\r\n  padding: 0 14px;\r\n  border-color: var(--dshm-hero-border);\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-hero-text);\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n}\n.dsh-market-next--app .dsm-btn--outline:hover{\r\n  background: var(--dshm-hero-outline-hover);\r\n  border-color: var(--dshm-hero-muted);\r\n}\n.dsh-market-next--app .dsm-btn--ghost{\r\n  height: 30px;\r\n  padding: 0 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  font-weight: 400;\r\n}\n.dsh-market-next--app .dsm-btn--ghost:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-btn:disabled{\r\n  pointer-events: none;\r\n  opacity: 1;\r\n}\n.dsh-market-next--app .dsm-btn--installing{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-mobile-nav{\r\n  display: none;\r\n  gap: 18px;\r\n  padding: 0 16px 10px;\r\n  overflow-x: auto;\r\n  scrollbar-width: none;\r\n}\n.dsh-market-next--app .dsm-mobile-nav::-webkit-scrollbar{\r\n  display: none;\r\n}\n.dsh-market-next--app .dsm-mobile-nav-item{\r\n  flex: none;\r\n  padding: 10px 0;\r\n  border: 0;\r\n  background: transparent;\r\n  box-shadow: inset 0 -2px 0 transparent;\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  transition: color 0.16s ease, box-shadow 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-mobile-nav-item:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-mobile-nav-item.is-active{\r\n  color: var(--dshm-text);\r\n  font-weight: 600;\r\n  box-shadow: inset 0 -2px 0 var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-scroll{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  overflow-x: hidden;\r\n  scrollbar-width: thin;\r\n}\n.dsh-market-next--app .dsm-content{\r\n  width: 100%;\r\n  \r\n  max-width: 1680px;\r\n  \r\n  container-type: inline-size;\r\n  margin: 0 auto;\r\n  padding: 26px 32px 72px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 100%;\r\n}\n.dsh-market-next--app .dsm-content > :not(.dsm-grow){\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next--app .dsm-grow{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n}\n.dsh-market-next--app .dsm-featured-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  margin-bottom: 12px;\r\n}\n.dsh-market-next--app .dsm-eyebrow{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 10.5px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.16em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-eyebrow::before{\r\n  content: '';\r\n  display: inline-block;\r\n  width: 14px;\r\n  height: 1px;\r\n  background: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsm-link{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  padding: 6px 2px;\r\n  border: 0;\r\n  border-radius: 4px;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 12px;\r\n  color: var(--dshm-text-3);\r\n  text-decoration: none;\r\n  cursor: pointer;\r\n  transition: color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-link:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-hero-grid{\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);\r\n  gap: 16px;\r\n}\n.dsh-market-next--app .dsm-hero{\r\n  position: relative;\r\n  isolation: isolate;\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 344px;\r\n  padding: 26px 28px;\r\n  border-radius: var(--dshm-r-lg);\r\n  background: var(--dshm-hero-bg);\r\n  color: var(--dshm-hero-text);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-hero-graphic{\r\n  position: absolute;\r\n  right: -26px;\r\n  bottom: -26px;\r\n  z-index: -1;\r\n  width: 310px;\r\n  height: auto;\r\n  color: var(--dshm-hero-art);\r\n  opacity: 1;\r\n  pointer-events: none;\r\n}\n.dsh-market-next--app .dsm-hero-body{\r\n  position: relative;\r\n  z-index: 1;\r\n  display: flex;\r\n  flex: 1 1 auto;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-hero-eyebrow{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 10px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.16em;\r\n  color: var(--dshm-hero-muted);\r\n  text-transform: uppercase;\r\n}\n.dsh-market-next--app .dsm-hero-ver{\r\n  flex: none;\r\n  margin-left: auto;\r\n  color: var(--dshm-hero-ok);\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 10.5px;\r\n  font-variant-numeric: tabular-nums;\r\n  letter-spacing: 0;\r\n  text-transform: none;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-hero-eyebrow .dsm-dot{\r\n  width: 3px;\r\n  height: 3px;\r\n  background: var(--dshm-hero-dot);\r\n}\n.dsh-market-next--app .dsm-hero-title{\r\n  margin: 16px 0 10px;\r\n  max-width: none;\r\n  font-size: clamp(23px, 2.1vw, 29px);\r\n  font-weight: 600;\r\n  line-height: 1.4;\r\n  letter-spacing: -0.015em;\r\n  color: var(--dshm-hero-text);\r\n  text-wrap: balance;\r\n}\n.dsh-market-next--app .dsm-hero-plugin{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin: 0 0 11px;\r\n}\n.dsh-market-next--app .dsm-hero-plugin-name{\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.03em;\r\n  line-height: 1.3;\r\n  color: var(--dshm-hero-text);\r\n}\n.dsh-market-next--app .dsm-hero-plugin-by{\r\n  margin-top: 0;\r\n  font-size: 11px;\r\n  color: var(--dshm-hero-muted);\r\n}\n.dsh-market-next--app .dsm-hero-desc{\r\n  max-width: 30em;\r\n  margin: 0 0 16px;\r\n  font-size: 12.5px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-hero-muted);\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-hero-stats{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px 14px;\r\n  margin: 0 0 18px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-hero-meta);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat svg{\r\n  color: var(--dshm-hero-dim);\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat--ok{\r\n  color: var(--dshm-hero-ok);\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat--eco{\r\n  color: var(--dshm-hero-eco);\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat--eco svg{\r\n  color: currentColor;\r\n}\n.dsh-market-next--app .dsm-hero-risk{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-hero-muted);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-hero-risk .dsm-dot{\r\n  width: 5px;\r\n  height: 5px;\r\n  background: currentColor;\r\n}\n.dsh-market-next--app .dsm-hero-risk.is-warn{\r\n  color: var(--dshm-hero-warn);\r\n}\n.dsh-market-next--app .dsm-hero-risk.is-bad{\r\n  color: var(--dshm-hero-bad);\r\n}\n.dsh-market-next--app .dsm-hero-risk.is-pending{\r\n  color: var(--dshm-hero-dim);\r\n}\n.dsh-market-next--app .dsm-hero-stats .dsm-stat--ok svg{\r\n  color: currentColor;\r\n}\n.dsh-market-next--app .dsm-hero-actions{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n  margin-top: auto;\r\n  padding-top: 0;\r\n}\n.dsh-market-next--app .dsm-spots{\r\n  display: grid;\r\n  grid-template-rows: 1fr 1fr;\r\n  gap: 16px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-spot{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  min-width: 0;\r\n  padding: 16px 16px 14px;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  cursor: pointer;\r\n  transition: border-color 0.18s ease, box-shadow 0.18s ease;\r\n}\n.dsh-market-next--app .dsm-spot:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), 0.04);\r\n}\n.dsh-market-next--app .dsm-spot-top{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 10px;\r\n}\n.dsh-market-next--app .dsm-spot-id{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-spot-name{\r\n  margin: 0;\r\n  font-size: 13.5px;\r\n  font-weight: 600;\r\n  line-height: 1.4;\r\n  letter-spacing: -0.005em;\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsm-spot-sub{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 8px;\r\n  margin-top: 2px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-spot-sub-text{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-spot-ver{\r\n  flex: none;\r\n  margin-left: auto;\r\n  color: var(--dshm-text-2);\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 10.5px;\r\n  font-variant-numeric: tabular-nums;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-spot-desc{\r\n  margin: 0;\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-2);\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n  min-height: calc(2 * 1.6em);\r\n}\n.dsh-market-next--app .dsm-spot-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n  margin-top: auto;\r\n  padding-top: 4px;\r\n}\n.dsh-market-next--app .dsm-spot-count{\r\n  margin-left: 0;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-spot-foot .dsm-btn{\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsm-list-head{\r\n  display: flex;\r\n  align-items: flex-end;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  flex-wrap: wrap;\r\n  margin: 38px 0 16px;\r\n}\n.dsh-market-next--app .dsm-list-head.is-flush{\r\n  margin-top: 0;\r\n}\n.dsh-market-next--app .dsm-list-title{\r\n  margin: 0;\r\n  font-size: 19px;\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  letter-spacing: -0.01em;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-list-meta{\r\n  margin: 3px 0 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-list-tools{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 14px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next--app .dsm-cat-tool{\r\n  display: none;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next--app .dsm-tool-label{\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-sort{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next--app .dsm-sort > span:first-child{\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-select{\r\n  position: relative;\r\n  display: inline-flex;\r\n  align-items: center;\r\n}\n.dsh-market-next--app .dsm-select select{\r\n  appearance: none;\r\n  -webkit-appearance: none;\r\n  height: 34px;\r\n  padding: 0 30px 0 11px;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n  transition: border-color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-select select:hover{\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsm-select select:focus-visible{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: 2px;\r\n}\n.dsh-market-next--app .dsm-select > svg{\r\n  position: absolute;\r\n  right: 9px;\r\n  color: var(--dshm-text-3);\r\n  pointer-events: none;\r\n}\n.dsh-market-next--app .dsm-grid{\r\n  display: grid;\r\n  \r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 16px;\r\n}\n@container (min-width: 1500px){\r\n  .dsh-market-next--app .dsm-grid {\r\n    grid-template-columns: repeat(4, minmax(0, 1fr));\r\n  }\r\n}\n@container (max-width: 899px){\r\n  .dsh-market-next--app .dsm-grid {\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\r\n}\n@container (max-width: 619px){\r\n  .dsh-market-next--app .dsm-grid {\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\r\n}\n.dsh-market-next--app .dsm-card{\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n  min-height: 214px;\r\n  padding: 17px 17px 14px;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  cursor: pointer;\r\n  transition: border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;\r\n}\n.dsh-market-next--app .dsm-card:hover .dsm-card-name{\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-card:hover{\r\n  border-color: var(--dshm-card-hover);\r\n  box-shadow: 0 6px 18px rgba(var(--dshm-shadow), 0.06), 0 18px 40px -24px rgba(var(--dshm-shadow), 0.18);\r\n  transform: translateY(-1px);\r\n}\n.dsh-market-next--app .dsm-card:focus-visible{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: 2px;\r\n}\n.dsh-market-next--app .dsm-card-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 11px;\r\n}\n.dsh-market-next--app .dsm-card-id{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-card-title-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-card-title-row .dsm-card-name{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-card-name{\r\n  margin: 0;\r\n  font-size: 14.5px;\r\n  font-weight: 600;\r\n  line-height: 1.35;\r\n  letter-spacing: -0.005em;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-eco-tag{\r\n  flex: none;\r\n  padding: 1px 5px;\r\n  border: 1px solid var(--dshm-eco-border);\r\n  border-radius: 4px;\r\n  background: var(--dshm-eco-bg);\r\n  color: var(--dshm-eco-text);\r\n  font-size: 9.5px;\r\n  line-height: 1.5;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-card-sub{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 8px;\r\n  margin-top: 2px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-card-sub-text{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-card-ver{\r\n  flex: none;\r\n  margin-left: auto;\r\n  color: var(--dshm-text-2);\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 10.5px;\r\n  font-variant-numeric: tabular-nums;\r\n  letter-spacing: 0;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-ai-tag{\r\n  display: inline-block;\r\n  margin-right: 5px;\r\n  padding: 0 4px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 3px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-3);\r\n  font-size: 9px;\r\n  line-height: 1.6;\r\n  vertical-align: 1px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-ai-tag--pick{\r\n  border-color: color-mix(in srgb, var(--dshm-accent) 32%, transparent);\r\n  background: color-mix(in srgb, var(--dshm-accent) 10%, transparent);\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-fav{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 32px;\r\n  height: 32px;\r\n  margin: -5px -5px 0 0;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  cursor: pointer;\r\n  transition: background 0.16s ease, color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-fav:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-heart);\r\n}\n.dsh-market-next--app .dsm-fav.is-on{\r\n  color: var(--dshm-heart);\r\n}\n.dsh-market-next--app .dsm-fav.is-on svg{\r\n  fill: currentColor;\r\n}\n.dsh-market-next--app .dsm-card-desc{\r\n  margin: 10px 0 0;\r\n  min-height: calc(2 * 1.6em);\r\n  font-size: 12.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-2);\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-card-stats{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 4px 12px;\r\n  margin-top: 10px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsm-stat{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-stat svg{\r\n  flex: none;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-stat--rating{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-stat--rating svg{\r\n  color: var(--dshm-star);\r\n  fill: var(--dshm-star);\r\n}\n.dsh-market-next--app .dsm-card-badges{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 5px;\r\n  margin: 9px 0 12px;\r\n  min-height: 0;\r\n}\n.dsh-market-next--app .dsm-card-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-top: auto;\r\n  padding-top: 12px;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-card-badges + .dsm-card-foot{\r\n  margin-top: auto;\r\n}\n.dsh-market-next--app .dsm-detail{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  margin-left: auto;\r\n  padding: 6px 2px;\r\n  border-radius: 4px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n  transition: color 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-card:hover .dsm-detail{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-badge{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  max-width: 100%;\r\n  padding: 3px 6px;\r\n  border: 1px solid transparent;\r\n  border-radius: 5px;\r\n  background: var(--dshm-badge-bg);\r\n  color: var(--dshm-badge-text);\r\n  font-size: 10px;\r\n  font-weight: 500;\r\n  line-height: 1.5;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next--app .dsm-badge--ok{\r\n  background: var(--dshm-success-soft);\r\n  border-color: var(--dshm-badge-ok-border);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-badge--warn{\r\n  background: var(--dshm-warn-soft);\r\n  border-color: var(--dshm-badge-warn-border);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-badge--danger{\r\n  background: var(--dshm-danger-soft);\r\n  border-color: var(--dshm-badge-danger-border);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsm-badge--info{\r\n  background: var(--dshm-accent-soft);\r\n  border-color: var(--dshm-badge-neutral-border);\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-badge--update{\r\n  background: var(--dshm-warn-soft);\r\n  border-color: var(--dshm-badge-warn-border);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsm-badge--installed{\r\n  background: var(--dshm-success-soft);\r\n  border-color: var(--dshm-badge-ok-border);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-badge--eco{\r\n  background: var(--dshm-eco-bg);\r\n  border-color: var(--dshm-eco-border);\r\n  color: var(--dshm-eco-text);\r\n}\n.dsh-market-next--app .dsm-badge:not([class*='--']){\r\n  border-color: var(--dshm-badge-neutral-border);\r\n}\n.dsh-market-next--app .dsm-dot{\r\n  flex: none;\r\n  width: 5px;\r\n  height: 5px;\r\n  border-radius: 50%;\r\n  background: currentColor;\r\n}\n.dsh-market-next--app .dsm-hero .dsm-badge--ok{\r\n  background: var(--dshm-hero-chip);\r\n  border-color: transparent;\r\n  color: var(--dshm-hero-ok);\r\n}\n.dsh-market-next--app .dsm-hero .dsm-btn--installed{\r\n  background: var(--dshm-hero-chip);\r\n  border-color: transparent;\r\n  color: var(--dshm-hero-ok);\r\n}\n.dsh-market-next--app .dsm-tile{\r\n  flex: none;\r\n  display: grid;\r\n  place-items: center;\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsm-skel{\r\n  border-radius: 6px;\r\n  background: linear-gradient(90deg, var(--dshm-skel) 25%, var(--dshm-skel-hi) 37%, var(--dshm-skel) 63%);\r\n  background-size: 400% 100%;\r\n  animation: dsm-shimmer 1.4s ease infinite;\r\n}\n@keyframes dsm-shimmer{\r\n  0% {\r\n    background-position: 100% 50%;\r\n  }\r\n  100% {\r\n    background-position: 0 50%;\r\n  }\r\n}\n.dsh-market-next--app .dsm-hero--skeleton{\r\n  justify-content: flex-start;\r\n}\n.dsh-market-next--app .dsm-skel-dark{\r\n  display: block;\r\n  background: var(--dshm-hero-chip);\r\n  border-radius: 6px;\r\n}\n.dsh-market-next--app .dsm-skel-tile{\r\n  width: 40px;\r\n  height: 40px;\r\n  border-radius: 10px;\r\n}\n.dsh-market-next--app .dsm-skel-line{\r\n  height: 10px;\r\n}\n.dsh-market-next--app .dsm-empty{\r\n  grid-column: 1 / -1;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 9px;\r\n  padding: 56px 24px;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px dashed var(--dshm-line-hi);\r\n  border-radius: var(--dshm-r-lg);\r\n  text-align: center;\r\n}\n.dsh-market-next--app .dsm-empty-title{\r\n  margin: 0;\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-empty-text{\r\n  max-width: 34em;\r\n  margin: 0;\r\n  font-size: 12.5px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-muted{\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-updates{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  max-width: 880px;\r\n  margin-top: 0;\r\n}\n.dsh-market-next--app .dsm-update-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 13px;\r\n  padding: 14px 16px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-update-body{\r\n  min-width: 0;\r\n  flex: 1 1 auto;\r\n}\n.dsh-market-next--app .dsm-update-name{\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text);\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-update-versions{\r\n  margin-top: 3px;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-update-versions b{\r\n  font-weight: 600;\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-update-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex: none;\r\n}\n.dsh-market-next--app .dsm-view-head{\r\n  display: flex;\r\n  align-items: flex-end;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  flex-wrap: wrap;\r\n  margin: 0 0 16px;\r\n}\n.dsh-market-next--app .dsm-view-head-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\n.dsh-market-next--app .dsh-market-next__filters{\r\n  margin: 0 0 18px;\r\n  padding: 14px 16px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__pills{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 2px;\r\n  flex: 0 0 auto;\r\n  margin: 0 0 16px;\r\n  padding: 3px;\r\n  width: fit-content;\r\n  max-width: 100%;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 9px;\r\n}\n.dsh-market-next--app .dsh-market-next__pill{\r\n  height: 30px;\r\n  padding: 0 12px;\r\n  border: 0;\r\n  border-radius: 6px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next--app .dsh-market-next__pill:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__pill--active{\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font-weight: 600;\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), 0.08);\r\n}\n.dsh-market-next--app .dsh-market-next__rank{\r\n  flex: 0 0 auto;\r\n  margin-top: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__rank-list{\r\n  display: flex;\r\n  flex: 0 0 auto;\r\n  flex-direction: column;\r\n  gap: 0;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsh-market-next__rank-row{\r\n  border: 0;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n  border-radius: 0;\r\n  background: transparent;\r\n}\n.dsh-market-next--app .dsh-market-next__rank-main{\r\n  gap: 14px;\r\n}\n.dsh-market-next--app .dsh-market-next__rank-install{\r\n  flex: 0 0 auto;\r\n  height: 32px;\r\n  min-width: 82px;\r\n  padding: 0 12px;\r\n  border: 0;\r\n  border-radius: 7px;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  opacity: 1;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__rank-install:hover{\r\n  background: var(--dshm-btn-hover);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__installed > .dsh-market-next__toolbar-meta{\r\n  display: none;\r\n}\n.dsh-market-next--app .dsh-market-next__settings{\r\n  padding: 24px 24px 20px;\r\n  overflow-y: auto;\r\n}\n.dsh-market-next--app .dsh-market-next__footer{\r\n  margin-top: 32px;\r\n  padding-top: 14px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__feedback{\r\n  position: relative;\r\n  flex: none;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-pop{\r\n  position: absolute;\r\n  top: calc(100% + 7px);\r\n  right: 0;\r\n  z-index: 30;\r\n  width: min(300px, 78vw);\r\n  padding: 8px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n  box-shadow:\r\n    0 2px 6px rgb(0 0 0 / 6%),\r\n    0 18px 40px -28px rgb(var(--dshm-shadow) / calc(0.9 * var(--dshm-shadow-k)));\r\n  text-align: left;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-head{\r\n  padding: 4px 8px 2px;\r\n  color: var(--dshm-text);\r\n  font-size: 11px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-desc{\r\n  margin: 0;\r\n  padding: 0 8px 8px;\r\n  color: var(--dshm-text-3);\r\n  font-size: 11px;\r\n  line-height: 1.6;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-route{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 8px;\r\n  border-radius: 8px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  text-decoration: none;\r\n}\n.dsh-market-next--app .dsh-market-next__feedback-route:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n@media (max-width: 1360px){.dsh-market-next--app .dsm-hero-graphic{\r\n    display: none;\r\n  }}\n@media (max-width: 1080px){.dsh-market-next--app,.dsh-market-next--app.dsh-market-next--rail-collapsed{\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\n.dsh-market-next--app .dsm-side{\r\n    display: none;\r\n  }\n.dsh-market-next--app .dsm-mobile-brand{\r\n    display: inline-flex;\r\n  }\n.dsh-market-next--app .dsm-mobile-nav{\r\n    display: flex;\r\n  }\n.dsh-market-next--app .dsm-cat-tool{\r\n    display: flex;\r\n  }\n.dsh-market-next--app .dsm-hero-grid{\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\n.dsh-market-next--app .dsm-spots{\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n    grid-template-rows: none;\r\n  }\n.dsh-market-next--app .dsm-hero{\r\n    min-height: 0;\r\n  }\n.dsh-market-next--app .dsm-content{\r\n    padding: 22px 28px 64px;\r\n  }}\n@media (max-width: 900px){.dsh-market-next--app .dsm-topbar-inner{\r\n    padding: 12px 24px;\r\n  }\n.dsh-market-next--app .dsm-content{\r\n    padding: 20px 24px 56px;\r\n  }}\n@media (max-width: 720px){.dsh-market-next--app .dsm-topbar-inner{\r\n    flex-wrap: wrap;\r\n    gap: 10px;\r\n    padding: 12px 16px;\r\n    min-height: 0;\r\n  }\n.dsh-market-next--app .dsm-mobile-brand{\r\n    order: 1;\r\n  }\n.dsh-market-next--app .dsm-btn--star{\r\n    width: 36px;\r\n    padding: 0;\r\n    font-size: 0;\r\n    gap: 0;\r\n  }\n.dsh-market-next--app .dsm-top-actions{\r\n    order: 2;\r\n  }\n.dsh-market-next--app .dsm-search{\r\n    order: 3;\r\n    flex-basis: 100%;\r\n    max-width: none;\r\n  }\n.dsh-market-next--app .dsm-mobile-nav{\r\n    padding: 0 16px 10px;\r\n  }\n.dsh-market-next--app .dsm-content{\r\n    padding: 18px 16px 48px;\r\n  }\n.dsh-market-next--app .dsm-list-head{\r\n    margin: 28px 0 14px;\r\n  }\n.dsh-market-next--app .dsm-list-tools{\r\n    width: 100%;\r\n  }\n.dsh-market-next--app .dsm-list-tools > .dsm-cat-tool,.dsh-market-next--app .dsm-list-tools > .dsm-sort{\r\n    flex: 1 1 0;\r\n    min-width: 0;\r\n  }\n.dsh-market-next--app .dsm-select{\r\n    flex: 1 1 auto;\r\n    min-width: 0;\r\n  }\n.dsh-market-next--app .dsm-select select{\r\n    width: 100%;\r\n  }\n.dsh-market-next--app .dsm-search input{\r\n    font-size: 16px;\r\n  }\n.dsh-market-next--app .dsm-fav{\r\n    width: 40px;\r\n    height: 40px;\r\n    margin: -6px -6px 0 0;\r\n  }\n.dsh-market-next--app .dsm-btn--black,.dsh-market-next--app .dsm-btn--update,.dsh-market-next--app .dsm-btn--installed{\r\n    height: 38px;\r\n    min-width: 88px;\r\n  }\n.dsh-market-next--app .dsm-search-clear{\r\n    width: 32px;\r\n    height: 32px;\r\n  }\n.dsh-market-next--app .dsm-detail{\r\n    padding: 12px 4px;\r\n  }\n.dsh-market-next--app .dsm-hero{\r\n    padding: 22px;\r\n  }\n.dsh-market-next--app .dsm-spots{\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\n.dsh-market-next--app .dsh-market-next__footer{\r\n    margin-top: 26px;\r\n  }}\n@media (max-width: 520px){.dsh-market-next--app .dsm-update-alert{\r\n    padding: 0 7px;\r\n    gap: 5px;\r\n  }\n.dsh-market-next--app .dsm-update-alert-label{\r\n    display: none;\r\n  }\n.dsh-market-next--app .dsm-btn--publish{\r\n    width: 40px;\r\n    height: 40px;\r\n    padding: 0;\r\n    font-size: 0;\r\n    gap: 0;\r\n  }\n.dsh-market-next--app .dsm-hero-title{\r\n    font-size: 22px;\r\n  }\n.dsh-market-next--app .dsm-card{\r\n    padding: 15px 15px 13px;\r\n  }\n.dsh-market-next--app .dsm-btn--publish svg{\r\n    width: 16px;\r\n    height: 16px;\r\n  }}\n.dsh-market-next--app.dsh-market-next--embedded{\r\n  display: block;\r\n  height: auto;\r\n  min-height: 0;\r\n  overflow: visible;\r\n  background: transparent;\r\n}\n.dsh-market-next--embedded .dsm-side{\r\n  display: none;\r\n}\n.dsh-market-next--embedded .dsm-main{\r\n  height: auto;\r\n}\n.dsh-market-next--embedded .dsm-topbar{\r\n  border-bottom: 0;\r\n  background: transparent;\r\n}\n.dsh-market-next--embedded .dsm-topbar-inner{\r\n  padding: 0 0 12px;\r\n  min-height: 0;\r\n}\n.dsh-market-next--embedded .dsm-mobile-nav{\r\n  display: flex;\r\n  padding: 0 0 8px;\r\n}\n.dsh-market-next--embedded .dsm-scroll{\r\n  overflow: visible;\r\n}\n.dsh-market-next--embedded .dsm-content{\r\n  min-height: 0;\r\n  padding: 0 0 24px;\r\n}\n.dsh-market-next--embedded .dsm-cat-tool{\r\n  display: flex;\r\n}\n.dsh-market-next--app .dsh-market-next__overlay{\r\n  z-index: 56;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-overlay{\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 55;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n  background: var(--dshm-scrim);\r\n  -webkit-backdrop-filter: blur(2px);\r\n  backdrop-filter: blur(2px);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-sheet{\r\n  width: min(760px, calc(100vw - 48px));\r\n  max-height: min(calc(100vh - 48px), 880px);\r\n  padding: 0;\r\n  overflow: hidden;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  box-shadow: 0 28px 80px rgba(var(--dshm-shadow), 0.26);\r\n}\n.dsh-market-next--app .dsh-market-next__detail{\r\n  display: flex;\r\n  flex-direction: column;\r\n  height: auto;\r\n  max-height: min(calc(100vh - 48px), 880px);\r\n  position: relative;\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 14px;\r\n  flex: none;\r\n  padding: 36px 40px 26px;\r\n  background: transparent;\r\n  border-bottom: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-icon{\r\n  flex: none;\r\n  width: 48px;\r\n  height: 48px;\r\n  display: grid;\r\n  place-items: center;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 13px;\r\n  background: var(--dshm-surface-2);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-head-main{\r\n  flex: 1 1 0;\r\n  min-width: 0;\r\n  padding-top: 1px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-title-row{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 7px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-title{\r\n  margin: 0;\r\n  font-size: 19px;\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  letter-spacing: -0.015em;\r\n  overflow-wrap: anywhere;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-ver{\r\n  padding: 1px 6px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 5px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  line-height: 1.55;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-gh{\r\n  display: inline-grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 22px;\r\n  height: 22px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 50%;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-gh:hover{\r\n  color: var(--dshm-text);\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-gh svg{\r\n  width: 12px;\r\n  height: 12px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-byline{\r\n  margin-top: 4px;\r\n  font-size: 12px;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author{\r\n  padding: 0;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author:hover{\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-close{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 36px;\r\n  height: 36px;\r\n  margin: 6px 4px 0 0;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-close:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-close svg{\r\n  width: 16px;\r\n  height: 16px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-body{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  overscroll-behavior: contain;\r\n  padding: 30px 40px 34px;\r\n  \r\n  grid-auto-rows: max-content;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-desc{\r\n  \r\n  max-width: none;\r\n  margin: 0;\r\n  font-size: 13px;\r\n  line-height: 1.75;\r\n  color: var(--dshm-text-2);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-raw{\r\n  margin: 12px 0 0;\r\n  padding-top: 10px;\r\n  border-top: 1px dashed var(--dshm-line);\r\n  font-size: 12.5px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-text-3);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-raw-label{\r\n  margin-right: 6px;\r\n  font-size: 10.5px;\r\n  letter-spacing: 0.02em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-factrow{\r\n  display: grid;\r\n  grid-template-columns: repeat(4, minmax(0, 1fr)) minmax(158px, 1.2fr);\r\n  gap: 0;\r\n  margin-top: 18px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact{\r\n  display: grid;\r\n  align-content: start;\r\n  gap: 4px;\r\n  min-width: 0;\r\n  padding: 12px 14px 14px;\r\n  border-right: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-k{\r\n  font-size: 10.5px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-v{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  min-width: 0;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 17px;\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  letter-spacing: -0.01em;\r\n  color: var(--dshm-text);\r\n  font-variant-numeric: tabular-nums;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-v small{\r\n  font-family: var(--dshm-sans, inherit);\r\n  font-size: 10.5px;\r\n  font-weight: 400;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-v .is-good{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-author{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  min-width: 0;\r\n  padding: 11px 14px;\r\n  border: 0;\r\n  background: var(--dshm-surface-2);\r\n  color: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-fact-author:hover{\r\n  background: var(--dshm-accent-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-avatar{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-avatar-bg);\r\n  border: 1px solid var(--dshm-avatar-border);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author-main{\r\n  display: grid;\r\n  gap: 1px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author-name{\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  overflow: hidden;\r\n  white-space: nowrap;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author-k{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-label{\r\n  margin: 22px 0 10px;\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.005em;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  padding: 12px 14px;\r\n  border: 1px solid var(--dshm-badge-ok-border);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-success-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-grade{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-grade svg{\r\n  display: block;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-dash{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending{\r\n  background: var(--dshm-surface-2);\r\n  border-color: var(--dshm-line);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-grade{\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-title{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-sub{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-when{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-warn{\r\n  background: var(--dshm-warn-soft);\r\n  border-color: var(--dshm-badge-warn-border);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-warn .dsh-market-next__detail-audit-grade{\r\n  background: var(--dshm-warn-soft);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-warn .dsh-market-next__detail-audit-title,.dsh-market-next--app .dsh-market-next__detail-audit.is-warn .dsh-market-next__detail-audit-when{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-danger{\r\n  background: var(--dshm-danger-soft);\r\n  border-color: var(--dshm-badge-danger-border);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-danger .dsh-market-next__detail-audit-grade{\r\n  background: var(--dshm-danger-soft);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit.is-danger .dsh-market-next__detail-audit-title,.dsh-market-next--app .dsh-market-next__detail-audit.is-danger .dsh-market-next__detail-audit-when{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-title{\r\n  margin: 0;\r\n  font-size: 12.5px;\r\n  font-weight: 600;\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-sub{\r\n  margin: 1px 0 0;\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-when{\r\n  display: grid;\r\n  justify-items: end;\r\n  gap: 1px;\r\n  margin-left: auto;\r\n  font-size: 11px;\r\n  color: var(--dshm-success);\r\n  text-align: right;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-audit-link{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-caps{\r\n  display: grid;\r\n  gap: 9px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-caps li{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 9px;\r\n  font-size: 12.5px;\r\n  line-height: 1.65;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-caps svg{\r\n  flex: none;\r\n  margin-top: 4px;\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-meta{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  margin: 22px 0 0;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src-sep{\r\n  width: 1px;\r\n  height: 10px;\r\n  background: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src a{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-src a:hover{\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex: none;\r\n  padding: 22px 40px 24px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-foot-left{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vempty{\r\n  align-self: center;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vmenu{\r\n  left: auto;\r\n  right: 0;\r\n  width: min(560px, calc(100vw - 40px));\r\n  padding: 8px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vhead,.dsh-market-next--app .dsh-market-next__detail-vlist .dsh-market-next__detail-vrow{\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) minmax(0, 0.75fr) minmax(0, 0.9fr);\r\n  gap: 10px;\r\n  align-items: center;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vhead{\r\n  padding: 5px 10px 8px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vlist .dsh-market-next__detail-vrow{\r\n  min-height: 40px;\r\n  padding: 8px 10px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow.is-current,.dsh-market-next--app .dsh-market-next__detail-vrow[aria-selected='true']{\r\n  background: var(--dshm-accent-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-dsh{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;\r\n  font-size: 11px;\r\n  color: var(--dshm-text);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vcurrent{\r\n  padding: 1px 5px;\r\n  border: 1px solid var(--dshm-accent-soft);\r\n  border-radius: 4px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-accent);\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 9px;\r\n  line-height: 1.5;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-result{\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-result.is-passed{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-result.is-passed.is-install{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-result.is-failed{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vrow-plugin,.dsh-market-next--app .dsh-market-next__detail-vrow-date{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vbtn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  height: 38px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vbtn:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vlabel{\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-vmono{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-author{\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  height: 38px;\r\n  min-width: 96px;\r\n  padding: 0 16px;\r\n  border: 1px solid transparent;\r\n  border-radius: var(--dshm-r-md);\r\n  font: inherit;\r\n  font-size: 13px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn--primary{\r\n  background: var(--dshm-accent);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn--primary:hover{\r\n  background: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn--danger{\r\n  background: var(--dshm-danger);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn-ghost{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  height: 38px;\r\n  padding: 0 10px;\r\n  border: 0;\r\n  border-radius: var(--dshm-r-md);\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-btn-ghost:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n@media (max-width: 720px){.dsh-market-next--app .dsh-market-next__detail-overlay{\r\n    padding: 12px;\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-sheet{\r\n    width: calc(100vw - 24px);\r\n    max-height: calc(100dvh - 24px);\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-head{\r\n    padding: 18px 16px 0 18px;\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-body{\r\n    padding: 15px 18px 20px;\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-factrow{\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-fact:nth-child(2),.dsh-market-next--app .dsh-market-next__detail-fact:nth-child(4){\r\n    border-right: 0;\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-fact:nth-child(1),.dsh-market-next--app .dsh-market-next__detail-fact:nth-child(2){\r\n    border-bottom: 1px solid var(--dshm-line);\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-fact-author{\r\n    grid-column: 1 / -1;\r\n    border-top: 1px solid var(--dshm-line);\r\n  }\n.dsh-market-next--app .dsh-market-next__detail-foot{\r\n    flex-wrap: wrap;\r\n    padding: 13px 18px 15px;\r\n  }}\n.dsh-market-next--app .dsm-settings{\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  width: min(620px, calc(100vw - 40px));\r\n  max-height: min(88vh, 840px);\r\n  overflow: hidden;\r\n  background: var(--dshm-surface);\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  box-shadow: 0 28px 80px rgba(var(--dshm-shadow), 0.26);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  flex: none;\r\n  padding: 22px 20px 16px 24px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-set-head h2{\r\n  margin: 0;\r\n  font-size: 17px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next--app .dsm-set-sub{\r\n  margin: 3px 0 0;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-close{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 36px;\r\n  height: 36px;\r\n  margin: -3px -4px 0 auto;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-close:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-body{\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  overscroll-behavior: contain;\r\n  padding: 4px 24px 6px;\r\n}\n.dsh-market-next--app .dsm-set-sec{\r\n  padding: 18px 0 20px;\r\n}\n.dsh-market-next--app .dsm-set-sec-h{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 12.5px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-set-kicker{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9.5px;\r\n  font-weight: 400;\r\n  letter-spacing: 0.12em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-sec-d{\r\n  margin: 5px 0 0;\r\n  max-width: 58ch;\r\n  font-size: 11.5px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-note{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 8px;\r\n  margin-top: 12px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-note-border);\r\n  border-radius: 8px;\r\n  background: var(--dshm-note-bg);\r\n  font-size: 11px;\r\n  line-height: 1.65;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-set-note svg{\r\n  flex: none;\r\n  margin-top: 2px;\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-set-group{\r\n  margin-top: 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  overflow: hidden;\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-set-row{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  padding: 13px 14px;\r\n}\n.dsh-market-next--app .dsm-set-row-main{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n}\n.dsh-market-next--app .dsm-set-row-h{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  font-size: 12.5px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-set-tag{\r\n  padding: 1px 5px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 4px;\r\n  background: var(--dshm-surface-2);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9px;\r\n  font-weight: 400;\r\n  letter-spacing: 0.04em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-row-d{\r\n  margin: 3px 0 0;\r\n  font-size: 11px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-switch{\r\n  position: relative;\r\n  flex: none;\r\n  width: 36px;\r\n  height: 20px;\r\n  margin-top: 2px;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 999px;\r\n  background: var(--dshm-switch-off);\r\n  cursor: pointer;\r\n  transition: background 0.18s ease;\r\n}\n.dsh-market-next--app .dsm-switch span{\r\n  position: absolute;\r\n  top: 2px;\r\n  left: 2px;\r\n  width: 16px;\r\n  height: 16px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-surface);\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), 0.2);\r\n  transition: transform 0.18s ease;\r\n}\n.dsh-market-next--app .dsm-switch.is-on{\r\n  background: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-switch.is-on span{\r\n  transform: translateX(16px);\r\n}\n.dsh-market-next--app .dsm-set-config{\r\n  display: grid;\r\n  gap: 10px;\r\n  padding: 12px 14px 14px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsm-set-field-k{\r\n  margin-bottom: 6px;\r\n  font-size: 10px;\r\n  letter-spacing: 0.04em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-input{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  height: 34px;\r\n  padding: 0 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  transition: border-color 0.16s ease, box-shadow 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-set-input:focus-within{\r\n  border-color: var(--dshm-accent);\r\n  box-shadow: 0 0 0 3px var(--dshm-focus);\r\n}\n.dsh-market-next--app .dsm-set-input input{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  height: 100%;\r\n  border: 0;\r\n  outline: 0;\r\n  background: transparent;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-set-input-suffix{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9.5px;\r\n  letter-spacing: 0.03em;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-presets{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n}\n.dsh-market-next--app .dsm-set-preset{\r\n  height: 24px;\r\n  padding: 0 9px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 5px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 10.5px;\r\n  cursor: pointer;\r\n  transition: border-color 0.16s ease, color 0.16s ease, background 0.16s ease;\r\n}\n.dsh-market-next--app .dsm-set-preset:hover{\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next--app .dsm-set-preset.is-active{\r\n  border-color: var(--dshm-accent);\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next--app .dsm-set-strategy{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 8px;\r\n  padding: 10px 14px 12px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-strategy input{\r\n  margin: 2px 0 0;\r\n  accent-color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-set-strategy small{\r\n  display: block;\r\n  margin-top: 2px;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-test{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  margin-top: 14px;\r\n}\n.dsh-market-next--app .dsm-set-test-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  height: 30px;\r\n  padding: 0 11px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 7px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-test-btn:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-test-btn:disabled{\r\n  color: var(--dshm-text-3);\r\n  cursor: default;\r\n}\n.dsh-market-next--app .dsm-set-test-result{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next--app .dsm-set-dot{\r\n  flex: none;\r\n  width: 5px;\r\n  height: 5px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-switch-off);\r\n}\n.dsh-market-next--app .dsm-set-test-result.is-ok .dsm-set-dot{\r\n  background: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsm-set-test-result.is-bad .dsm-set-dot{\r\n  background: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsm-set-host{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsm-set-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  flex: none;\r\n  padding: 14px 24px 16px;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-set-foot-hint{\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-set-btn{\r\n  height: 34px;\r\n  padding: 0 14px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-btn:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-btn:first-of-type{\r\n  margin-left: auto;\r\n}\n.dsh-market-next--app .dsm-set-btn--primary{\r\n  border-color: transparent;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-set-btn--primary:hover{\r\n  background: var(--dshm-btn-hover);\r\n  color: var(--dshm-surface);\r\n}\n@keyframes dsm-spin{\r\n  to {\r\n    transform: rotate(360deg);\r\n  }\r\n}\n.dsh-market-next--app .dsm-spin{\r\n  animation: dsm-spin 0.8s linear infinite;\r\n}\n@media (max-width: 720px){.dsh-market-next--app .dsm-settings{\r\n    width: calc(100vw - 24px);\r\n    max-height: calc(100dvh - 24px);\r\n  }\n.dsh-market-next--app .dsm-set-head{\r\n    padding: 18px 14px 14px 18px;\r\n  }\n.dsh-market-next--app .dsm-set-body{\r\n    padding: 2px 18px 4px;\r\n  }\n.dsh-market-next--app .dsm-set-foot{\r\n    padding: 12px 18px 14px;\r\n  }\n.dsh-market-next--app .dsm-set-foot-hint{\r\n    display: none;\r\n  }\n.dsh-market-next--app .dsm-set-input input{\r\n    font-size: 12.5px;\r\n  }\n.dsh-market-next--app .dsm-set-preset{\r\n    height: 28px;\r\n  }}\n.dsh-market-next--app .dsh-market-next__install-accel{\r\n  display: grid;\r\n  gap: 6px;\r\n  margin-top: 2px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsh-market-next__install-accel-label{\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__install-accel-select{\r\n  width: 100%;\r\n  height: 34px;\r\n  padding: 0 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__install-accel-select:focus-visible{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: 2px;\r\n}\n.dsh-market-next--app .dsh-market-next__install-accel-hint{\r\n  margin: 0;\r\n  font-size: 10.5px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-page{\r\n  gap: 22px;\r\n}\n.dsh-market-next--app .dsm-author-crumbs{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  min-height: 20px;\r\n}\n.dsh-market-next--app .dsm-author-crumb{\r\n  padding: 0;\r\n  border: 0;\r\n  background: transparent;\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-3);\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-author-crumb:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-crumb-sep{\r\n  color: var(--dshm-text-3);\r\n  opacity: 0.65;\r\n}\n.dsh-market-next--app .dsm-author-crumb-current{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-author-hero{\r\n  overflow: hidden;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-lg);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next--app .dsm-author-hero-top{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 18px;\r\n  padding: 24px 26px 22px;\r\n}\n.dsh-market-next--app .dsm-author-avatar{\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  width: 64px;\r\n  height: 64px;\r\n  border-radius: 15px;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-surface);\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 28px;\r\n  font-weight: 600;\r\n  line-height: 1;\r\n}\n.dsh-market-next--app .dsm-author-identity{\r\n  min-width: 0;\r\n  flex: 1 1 0;\r\n}\n.dsh-market-next--app .dsm-author-name{\r\n  margin: 0;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 30px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.02em;\r\n  line-height: 1.15;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-handle{\r\n  margin: 2px 0 0;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-summary{\r\n  margin: 8px 0 0;\r\n  font-size: 12.5px;\r\n  line-height: 1.55;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-author-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex: none;\r\n}\n.dsh-market-next--app .dsm-author-action{\r\n  height: 32px;\r\n  padding: 0 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-sm);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-author-action:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-metrics{\r\n  display: grid;\r\n  grid-template-columns: repeat(4, minmax(0, 1fr));\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-author-metric{\r\n  min-width: 0;\r\n  padding: 15px 26px 17px;\r\n}\n.dsh-market-next--app .dsm-author-metric + .dsm-author-metric{\r\n  border-left: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-author-metric-label{\r\n  display: block;\r\n  font-size: 10.5px;\r\n  line-height: 1.4;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-metric-value{\r\n  display: block;\r\n  margin-top: 3px;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 21px;\r\n  font-weight: 600;\r\n  line-height: 1.25;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-metric-sub{\r\n  display: block;\r\n  margin-top: 2px;\r\n  font-size: 10px;\r\n  line-height: 1.5;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-section{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 14px;\r\n}\n.dsh-market-next--app .dsm-author-section-head{\r\n  display: flex;\r\n  align-items: flex-end;\r\n  justify-content: space-between;\r\n  gap: 18px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next--app .dsm-author-section-title{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 8px;\r\n  margin: 0;\r\n  font-size: 18px;\r\n  font-weight: 600;\r\n  line-height: 1.3;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next--app .dsm-author-count{\r\n  display: inline-grid;\r\n  place-items: center;\r\n  min-width: 20px;\r\n  height: 18px;\r\n  padding: 0 6px;\r\n  border-radius: 4px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-3);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10px;\r\n  font-weight: 500;\r\n}\n.dsh-market-next--app .dsm-author-section-meta{\r\n  margin: 3px 0 0;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-author-tools{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next--app .dsm-author-chips{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next--app .dsm-author-chip{\r\n  height: 30px;\r\n  padding: 0 11px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-author-chip:hover{\r\n  border-color: var(--dshm-badge-neutral-border);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-author-chip.is-on{\r\n  border-color: var(--dshm-accent);\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent-text);\r\n  font-weight: 600;\r\n}\n.dsh-market-next--app .dsm-author-chip-count{\r\n  margin-left: 2px;\r\n  color: var(--dshm-text-3);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10px;\r\n}\n.dsh-market-next--app .dsm-author-chip.is-on .dsm-author-chip-count{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-author-sort{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsm-author-sort .dsm-select{\r\n  height: 30px;\r\n}\n.dsh-market-next--app .dsm-author-sort .dsm-select select{\r\n  height: 30px;\r\n  font-size: 11.5px;\r\n}\n@media (max-width: 1024px){.dsh-market-next--app .dsm-author-metrics{\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\n.dsh-market-next--app .dsm-author-metric:nth-child(3){\r\n    border-left: 0;\r\n    border-top: 1px solid var(--dshm-line);\r\n  }\n.dsh-market-next--app .dsm-author-metric:nth-child(4){\r\n    border-top: 1px solid var(--dshm-line);\r\n  }}\n@media (max-width: 720px){.dsh-market-next--app .dsm-author-hero-top{\r\n    flex-wrap: wrap;\r\n    padding: 18px 18px 16px;\r\n    gap: 13px;\r\n  }\n.dsh-market-next--app .dsm-author-actions{\r\n    width: 100%;\r\n    justify-content: flex-end;\r\n  }\n.dsh-market-next--app .dsm-author-avatar{\r\n    width: 52px;\r\n    height: 52px;\r\n    border-radius: 12px;\r\n    font-size: 23px;\r\n  }\n.dsh-market-next--app .dsm-author-name{\r\n    font-size: 24px;\r\n  }\n.dsh-market-next--app .dsm-author-metric{\r\n    padding: 12px 18px 14px;\r\n  }\n.dsh-market-next--app .dsm-author-section-head{\r\n    align-items: flex-start;\r\n  }\n.dsh-market-next--app .dsm-author-tools{\r\n    width: 100%;\r\n    justify-content: space-between;\r\n  }\n.dsh-market-next--app .dsm-author-chips{\r\n    flex-wrap: wrap;\r\n  }}\n.dsh-market-next--app .dsh-market-next__preflight{\r\n  display: grid;\r\n  gap: 5px;\r\n  margin-top: 2px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight.is-warn{\r\n  border-color: var(--dshm-badge-warn-border);\r\n  background: var(--dshm-warn-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight.is-danger{\r\n  border-color: var(--dshm-badge-danger-border);\r\n  background: var(--dshm-danger-soft);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-state{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9.5px;\r\n  font-weight: 500;\r\n  letter-spacing: 0.03em;\r\n  padding: 1px 6px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-state.is-ok{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-state.is-warn{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-state.is-danger{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-line{\r\n  margin: 0;\r\n  font-size: 11px;\r\n  line-height: 1.55;\r\n  color: var(--dshm-text-3);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsh-market-next__preflight-line code{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tabs{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  margin: 12px 0 6px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 8px 6px;\r\n  border: 0;\r\n  border-bottom: 2px solid transparent;\r\n  background: none;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab.is-active{\r\n  color: var(--dshm-ink);\r\n  border-bottom-color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab-count{\r\n  min-width: 18px;\r\n  padding: 0 5px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-3);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 9.5px;\r\n  line-height: 16px;\r\n  text-align: center;\r\n}\n.dsh-market-next--app .dsh-market-next__installed-tab.is-active .dsh-market-next__installed-tab-count{\r\n  background: var(--dshm-accent-soft);\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsh-market-next__bundle-tile--avatar{\r\n  position: relative;\r\n  overflow: hidden;\r\n}\n.dsh-market-next--app .dsh-market-next__bundle-avatar{\r\n  position: absolute;\r\n  inset: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n  opacity: 0;\r\n  transition: opacity 160ms ease;\r\n}\n.dsh-market-next--app .dsh-market-next__bundle-avatar.is-loaded{\r\n  opacity: 1;\r\n}\n.dsh-market-next--app .dsm-set-tabs{\r\n  display: flex;\r\n  flex: none;\r\n  gap: 2px;\r\n  padding: 0 20px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next--app .dsm-set-tab{\r\n  padding: 10px 12px 9px;\r\n  border: 0;\r\n  border-bottom: 2px solid transparent;\r\n  background: none;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsm-set-tab:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsm-set-tab.is-active{\r\n  color: var(--dshm-ink);\r\n  border-bottom-color: var(--dshm-accent);\r\n}\n.dsh-market-next--app .dsm-about-brand{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  margin-bottom: 12px;\r\n}\n.dsh-market-next--app .dsm-about-mark{\r\n  display: grid;\r\n  place-items: center;\r\n  width: 46px;\r\n  height: 46px;\r\n  border-radius: 13px;\r\n  background: var(--dshm-text);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next--app .dsm-about-brand strong{\r\n  display: block;\r\n  font-family: var(--dshm-font-display);\r\n  font-size: 16px;\r\n  letter-spacing: 0.08em;\r\n}\n.dsh-market-next--app .dsm-about-brand > div > span{\r\n  display: block;\r\n  margin-top: 1px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-about-desc{\r\n  margin: 0;\r\n  font-size: 12px;\r\n  line-height: 1.7;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-about-ships{\r\n  margin: 8px 0 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-about-meta{\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 12px;\r\n  margin: 14px 0 0;\r\n}\n.dsh-market-next--app .dsm-about-meta dt{\r\n  font-size: 9.5px;\r\n  letter-spacing: 0.08em;\r\n  text-transform: uppercase;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-about-meta dd{\r\n  margin: 3px 0 0;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  color: var(--dshm-text-2);\r\n  overflow-wrap: anywhere;\r\n}\n.dsh-market-next--app .dsm-about-links{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 14px;\r\n  margin-top: 16px;\r\n}\n.dsh-market-next--app .dsm-about-links a{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-accent);\r\n  text-decoration: none;\r\n}\n.dsh-market-next--app .dsm-about-links a:hover{\r\n  text-decoration: underline;\r\n}\n.dsh-market-next--app .dsm-about-feedback{\r\n  margin-top: 16px;\r\n  padding: 12px 14px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsm-about-feedback-h{\r\n  font-size: 9.5px;\r\n  letter-spacing: 0.08em;\r\n  text-transform: uppercase;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next--app .dsm-about-feedback-d{\r\n  margin: 6px 0 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next--app .dsm-about-links--feedback{\r\n  margin-top: 10px;\r\n}\n.dsh-market-next--app .dsm-about .dsm-set-note{\r\n  margin-top: 16px;\r\n}\n@media (max-width: 720px){.dsh-market-next--app .dsm-about-meta{\r\n    grid-template-columns: 1fr;\r\n  }}\n.dsh-market-next--app .dsh-market-next__detail-cmd{\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr);\r\n  align-items: center;\r\n  gap: 4px 12px;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-label{\r\n  margin: 0;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  min-width: 0;\r\n  padding: 3px 4px 3px 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-code{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  overflow-x: auto;\r\n  overflow-y: hidden;\r\n  white-space: pre;\r\n  padding: 3px 0;\r\n  scrollbar-width: none;\r\n  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text);\r\n  user-select: text;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-code::-webkit-scrollbar{\r\n  height: 0;\r\n  width: 0;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-copy{\r\n  flex: none;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 24px;\r\n  height: 24px;\r\n  padding: 0;\r\n  border: 1px solid transparent;\r\n  border-radius: 5px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-copy:hover{\r\n  border-color: var(--dshm-line);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-copy.is-done{\r\n  border-color: var(--dshm-success);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next--app .dsh-market-next__detail-cmd-none{\r\n  grid-column: 2;\r\n  margin: 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}";

    // src/styles/panel.css
    var panel_default = ".dsh-market-next{\r\n  \r\n  --dshm-bg: #f3f4f6;\r\n  --dshm-surface: #ffffff;\r\n  --dshm-surface-2: #fafbfc;\r\n  --dshm-plate: #fcfcfd;\r\n  --dshm-text: #11151c;\r\n  --dshm-text-2: #3f4854;\r\n  --dshm-text-3: #626a76;\r\n  --dshm-line: #e3e6eb;\r\n  --dshm-line-hi: #cdd3dc;\r\n  --dshm-accent: #2a46c4;\r\n  --dshm-accent-text: #1d36a2;\r\n  --dshm-accent-soft: #eef1fc;\r\n  --dshm-success: #0f6b4f;\r\n  --dshm-success-soft: #e9f4ef;\r\n  --dshm-warn: #8a5300;\r\n  --dshm-warn-soft: #fbf1e3;\r\n  --dshm-danger: #a3341f;\r\n  --dshm-danger-soft: #fbedea;\r\n  --dshm-idle: #8a929e;\r\n  --dshm-violet: #5b4bc4;\r\n  --dshm-cyan: #0e7490;\r\n  --dshm-star: #a9791a;\r\n  --dshm-heart: #df3b57;\r\n  --dshm-side: #ffffff;\r\n  --dshm-side-sep: #e3e6eb;\r\n  --dshm-nav-active: #eef1fc;\r\n  --dshm-nav-active-text: #1d36a2;\r\n  --dshm-num: #626a76;\r\n  --dshm-hero-bg: #14181f;\r\n  --dshm-hero-line: rgba(255, 255, 255, 0.09);\r\n  --dshm-hero-text: #f6f8fb;\r\n  --dshm-hero-muted: #a9b3c2;\r\n  --dshm-hero-dim: #8d98a8;\r\n  --dshm-hero-chip: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-ok: #9bd8bd;\r\n  --dshm-hero-btn-bg: #f5f7fa;\r\n  --dshm-hero-btn-fg: #11151c;\r\n  --dshm-hero-border: rgba(255, 255, 255, 0.26);\r\n  --dshm-hero-outline-hover: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-art: #8fa2ff;\r\n  --dshm-hero-dot: #55606f;\r\n  --dshm-hero-warn: #f3c969;\r\n  --dshm-hero-bad: #ff9f8f;\r\n  --dshm-badge-bg: #f4f5f7;\r\n  --dshm-badge-text: #4c5561;\r\n  --dshm-badge-ok-border: #d3e8df;\r\n  --dshm-badge-warn-border: #f0e0c7;\r\n  --dshm-badge-danger-border: #e9c9c1;\r\n  --dshm-badge-neutral-border: #e6e9ed;\r\n  --dshm-eco-bg: #f4f1fb;\r\n  --dshm-eco-border: #e4dcf5;\r\n  --dshm-eco-text: #5b4bc4;\r\n  --dshm-hero-eco: #c4b5fd;\r\n  --dshm-avatar-bg: #e8ebf2;\r\n  --dshm-avatar-border: #dce1e9;\r\n  --dshm-hero-meta: #b9c2ce;\r\n  --dshm-installed-border: #cbe5da;\r\n  --dshm-note-bg: #f6f8fd;\r\n  --dshm-note-border: #e1e7f7;\r\n  --dshm-switch-off: #d9dde4;\r\n  --dshm-update: #2a46c4;\r\n  --dshm-update-hover: #1d36a2;\r\n  --dshm-btn: #11151c;\r\n  --dshm-btn-hover: #242b36;\r\n  --dshm-btn-text: #ffffff;\r\n  --dshm-card-hover: #d5dae2;\r\n  --dshm-focus: rgba(42, 70, 196, 0.12);\r\n  --dshm-skel: #e9ecf0;\r\n  --dshm-skel-hi: #f5f7fa;\r\n  --dshm-scrim: rgba(17, 21, 28, 0.44);\r\n  --dshm-font-display: 'Bahnschrift', 'DIN Alternate', 'Helvetica Neue', 'Segoe UI', sans-serif;\r\n  --dshm-r-sm: 6px;\r\n  --dshm-r-md: 10px;\r\n  --dshm-r-lg: 14px;\r\n  --dshm-mono: ui-monospace, 'Cascadia Mono', 'SF Mono', Consolas, 'Liberation Mono', monospace;\r\n  --dshm-shadow: 17, 21, 28;\r\n  --dshm-shadow-k: 0.06;\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']),.dsh-market-next[data-dshm-theme='dark']{\r\n  --dshm-bg: #0b0d11;\r\n  --dshm-surface: #12161c;\r\n  --dshm-surface-2: #171b22;\r\n  --dshm-plate: #0f1319;\r\n  --dshm-text: #e9ecf1;\r\n  --dshm-text-2: #aab2bd;\r\n  --dshm-text-3: #7e8792;\r\n  --dshm-line: #232933;\r\n  --dshm-line-hi: #323a46;\r\n  --dshm-accent: #7c8cff;\r\n  --dshm-accent-text: #a3afff;\r\n  --dshm-accent-soft: #1c2340;\r\n  --dshm-success: #4bc79a;\r\n  --dshm-success-soft: #122a22;\r\n  --dshm-warn: #d9a64a;\r\n  --dshm-warn-soft: #2a2112;\r\n  --dshm-danger: #e5795f;\r\n  --dshm-danger-soft: #2c1a15;\r\n  --dshm-idle: #7e8792;\r\n  --dshm-violet: #a78bfa;\r\n  --dshm-cyan: #22d3ee;\r\n  --dshm-star: #d8a53a;\r\n  --dshm-heart: #ff6b81;\r\n  --dshm-side: #0e1116;\r\n  --dshm-side-sep: #232933;\r\n  --dshm-nav-active: #1c2340;\r\n  --dshm-nav-active-text: #a3afff;\r\n  --dshm-num: #7e8792;\r\n  --dshm-hero-bg: #0f1319;\r\n  --dshm-hero-line: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-text: #f6f8fb;\r\n  --dshm-hero-muted: #b6bec9;\r\n  --dshm-hero-dim: #8b95a2;\r\n  --dshm-hero-chip: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-ok: #8edcb6;\r\n  --dshm-hero-btn-bg: #f5f7fa;\r\n  --dshm-hero-btn-fg: #11151c;\r\n  --dshm-hero-border: rgba(255, 255, 255, 0.26);\r\n  --dshm-hero-outline-hover: rgba(255, 255, 255, 0.08);\r\n  --dshm-hero-art: #8fa2ff;\r\n  --dshm-hero-dot: #6b7686;\r\n  --dshm-hero-warn: #f3c969;\r\n  --dshm-hero-bad: #ff9f8f;\r\n  --dshm-badge-bg: #1a1f27;\r\n  --dshm-badge-text: #aab1bb;\r\n  --dshm-badge-ok-border: #23443a;\r\n  --dshm-badge-warn-border: #4a3a1c;\r\n  --dshm-badge-danger-border: #4a2a24;\r\n  --dshm-badge-neutral-border: #2b323c;\r\n  --dshm-eco-bg: #201a33;\r\n  --dshm-eco-border: #332a4d;\r\n  --dshm-eco-text: #c4b5fd;\r\n  --dshm-hero-eco: #c4b5fd;\r\n  --dshm-avatar-bg: #1a1f27;\r\n  --dshm-avatar-border: #2b323c;\r\n  --dshm-hero-meta: #b9c2ce;\r\n  --dshm-installed-border: #2a5545;\r\n  --dshm-note-bg: #151b2b;\r\n  --dshm-note-border: #263149;\r\n  --dshm-switch-off: #2b323d;\r\n  --dshm-update: #5462e8;\r\n  --dshm-update-hover: #6573f0;\r\n  --dshm-btn: #e9ecf1;\r\n  --dshm-btn-hover: #ffffff;\r\n  --dshm-btn-text: #0b0d11;\r\n  --dshm-card-hover: #3a4250;\r\n  --dshm-focus: rgba(124, 140, 255, 0.2);\r\n  --dshm-skel: #171c23;\r\n  --dshm-skel-hi: #20262f;\r\n  --dshm-scrim: rgba(0, 0, 0, 0.58);\r\n  --dshm-shadow: 0, 0, 0;\r\n  --dshm-shadow-k: 0.7;\r\n}\n.dsh-market-next{\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-height: 0;\r\n  height: 100%;\r\n  padding: 20px 24px 12px;\r\n  gap: 16px;\r\n  color: var(--dshm-text);\r\n  background: var(--dshm-bg);\r\n  font-size: 13px;\r\n  line-height: 1.5;\r\n  overflow-y: auto;\r\n  \r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__toolbar{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__toolbar-row{\r\n  display: flex;\r\n  gap: 10px;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__segmented{\r\n  display: inline-flex;\r\n  padding: 3px;\r\n  gap: 2px;\r\n  border-radius: 9px;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__segment{\r\n  appearance: none;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-weight: 500;\r\n  padding: 5px 14px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__segment:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__segment--active{\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 8%);\r\n}\n.dsh-market-next__segment-count{\r\n  font-size: 11px;\r\n  padding: 0 5px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__order{\r\n  display: inline-flex;\r\n  padding: 3px;\r\n  gap: 2px;\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__order-item{\r\n  appearance: none;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-weight: 500;\r\n  padding: 5px 13px;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  transition: background 0.12s ease, color 0.12s ease, box-shadow 0.12s ease;\r\n}\n.dsh-market-next__order-item:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__order-item--active{\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font-weight: 600;\r\n  box-shadow: 0 1px 2px rgba(var(--dshm-shadow), calc(0.18 * var(--dshm-shadow-k)));\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']) .dsh-market-next__order-item--active,.dsh-market-next[data-dshm-theme='dark'] .dsh-market-next__order-item--active{\r\n  background: var(--dshm-surface-2);\r\n  box-shadow:\r\n    inset 0 1px 0 rgb(255 255 255 / 7%),\r\n    0 1px 2px rgba(var(--dshm-shadow), calc(0.5 * var(--dshm-shadow-k)));\r\n}\n.dsh-market-next__search-wrap{\r\n  position: relative;\r\n  \r\n  flex: 0 1 260px;\r\n  min-width: 160px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next__placeholder{\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  flex: 1;\r\n  min-height: 220px;\r\n  padding: 24px;\r\n  border: 1px dashed var(--dshm-line-hi);\r\n  border-radius: 16px;\r\n  text-align: center;\r\n}\n.dsh-market-next__placeholder-title{\r\n  margin: 0;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n}\n.dsh-market-next__input{\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  padding: 8px 12px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n}\n.dsh-market-next__input:focus{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: -1px;\r\n}\n.dsh-market-next__search-icon{\r\n  position: absolute;\r\n  left: 11px;\r\n  top: 50%;\r\n  transform: translateY(-50%);\r\n  color: var(--dshm-text-2);\r\n  pointer-events: none;\r\n}\n.dsh-market-next__search{\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  padding: 8px 12px 8px 33px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 9px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n}\n.dsh-market-next__search:focus{\r\n  outline: 2px solid var(--dshm-accent);\r\n  outline-offset: -1px;\r\n}\n.dsh-market-next__search::-webkit-search-cancel-button{\r\n  cursor: pointer;\r\n}\n.dsh-market-next__icon-button{\r\n  position: relative;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 32px;\r\n  height: 32px;\r\n  flex: 0 0 auto;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n}\n.dsh-market-next__icon-button:hover:not(:disabled){\r\n  color: var(--dshm-text);\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next__icon-button--active{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n}\n.dsh-market-next__icon-button:disabled{\r\n  opacity: 0.55;\r\n  cursor: default;\r\n}\n.dsh-market-next__dot-badge{\r\n  position: absolute;\r\n  top: -5px;\r\n  right: -5px;\r\n  min-width: 15px;\r\n  height: 15px;\r\n  padding: 0 3px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-accent);\r\n  color: var(--dshm-bg);\r\n  font-size: 10px;\r\n  line-height: 15px;\r\n  text-align: center;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__spin{\r\n  animation: dsh-market-next-spin 0.9s linear infinite;\r\n}\n@keyframes dsh-market-next-spin{\r\n  to {\r\n    transform: rotate(360deg);\r\n  }\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__spin{\r\n    animation: none;\r\n  }}\n.dsh-market-next__pills{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  padding-bottom: 2px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__pill{\r\n  appearance: none;\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  border: 1px solid transparent;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  padding: 5px 13px;\r\n  border-radius: 999px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  transition: background 0.12s ease, border-color 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__pill:hover{\r\n  border-color: var(--dshm-line);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__pill:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__pill--active{\r\n  background: var(--dshm-surface-2);\r\n  border-color: var(--dshm-line);\r\n  color: var(--dshm-text);\r\n  font-weight: 600;\r\n}\n.dsh-market-next__toolbar-meta{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__dot{\r\n  opacity: 0.5;\r\n}\n.dsh-market-next__stale{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next__button{\r\n  appearance: none;\r\n  border: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  padding: 5px 10px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__button:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next__button:disabled{\r\n  opacity: 0.55;\r\n  cursor: default;\r\n}\n.dsh-market-next__button--primary{\r\n  background: var(--dshm-text);\r\n  border-color: var(--dshm-text);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next__button--primary:hover:not(:disabled){\r\n  background: var(--dshm-text);\r\n  border-color: var(--dshm-text);\r\n  opacity: 0.88;\r\n}\n.dsh-market-next__button--danger{\r\n  color: var(--dshm-danger);\r\n  border-color: var(--dshm-danger);\r\n}\n.dsh-market-next__sentinel{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  min-height: 44px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__spinner{\r\n  width: 16px;\r\n  height: 16px;\r\n  border-radius: 50%;\r\n  border: 2px solid var(--dshm-line-hi);\r\n  border-top-color: var(--dshm-accent);\r\n  animation: dsh-market-next-spin 0.7s linear infinite;\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__spinner{\r\n    animation: none;\r\n    border-top-color: var(--dshm-line-hi);\r\n  }}\n.dsh-market-next__more{\r\n  align-self: center;\r\n  margin: 10px 0 14px;\r\n  padding: 7px 20px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__more:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__filters{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 9px;\r\n  padding: 12px 14px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next__facet-group{\r\n  display: flex;\r\n  gap: 12px;\r\n  align-items: baseline;\r\n}\n.dsh-market-next__facet-label{\r\n  flex: 0 0 120px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__facet-values{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 5px;\r\n}\n.dsh-market-next__chip{\r\n  appearance: none;\r\n  border: 1px solid var(--dshm-line);\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  padding: 2px 10px;\r\n  border-radius: 999px;\r\n  cursor: pointer;\r\n  text-transform: capitalize;\r\n}\n.dsh-market-next__chip--active{\r\n  background: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next__chip--active:hover{\r\n  background: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n  color: var(--dshm-bg);\r\n}\n.dsh-market-next__filters-foot{\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  gap: 10px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  padding-top: 9px;\r\n}\n.dsh-market-next__check{\r\n  display: flex;\r\n  gap: 6px;\r\n  align-items: center;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__featured{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  flex: 0 0 auto;\r\n  padding: 2px 0 14px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__featured-head{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 10px;\r\n}\n.dsh-market-next__featured-head h2{\r\n  margin: 0;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next__refresh-link{\r\n  margin-left: auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  appearance: none;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  padding: 3px 6px;\r\n  border-radius: 6px;\r\n  cursor: pointer;\r\n  transition: color 0.12s ease, background 0.12s ease;\r\n}\n.dsh-market-next__refresh-link:hover:not(:disabled){\r\n  color: var(--dshm-accent);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__refresh-link:disabled{\r\n  opacity: 0.6;\r\n  cursor: default;\r\n}\n.dsh-market-next__featured-grid{\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(268px, 1fr));\r\n  gap: 12px;\r\n}\n.dsh-market-next__grid{\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(268px, 1fr));\r\n  gap: 12px;\r\n  align-content: start;\r\n}\n.dsh-market-next__card{\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 11px;\r\n  padding: 16px 16px 13px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 16px;\r\n  background: var(--dshm-surface);\r\n  cursor: pointer;\r\n  text-align: left;\r\n  min-width: 0;\r\n  \r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 6%), 0 10px 24px -18px rgb(0 0 0 / 22%);\r\n  transition: border-color 0.12s ease, box-shadow 0.12s ease, transform 0.12s ease;\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']) .dsh-market-next__card,.dsh-market-next[data-dshm-theme='dark'] .dsh-market-next__card{\r\n  box-shadow:\r\n    inset 0 1px 0 rgb(255 255 255 / 6%),\r\n    0 1px 2px rgb(0 0 0 / 32%),\r\n    0 12px 26px -18px rgb(0 0 0 / 48%);\r\n}\n.dsh-market-next__card:hover{\r\n  border-color: var(--dshm-line-hi);\r\n  box-shadow: 0 2px 4px rgb(0 0 0 / 8%), 0 16px 32px -20px rgb(0 0 0 / 30%);\r\n  transform: translateY(-1px);\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']) .dsh-market-next__card:hover,.dsh-market-next[data-dshm-theme='dark'] .dsh-market-next__card:hover{\r\n  box-shadow:\r\n    inset 0 1px 0 rgb(255 255 255 / 8%),\r\n    0 2px 6px rgb(0 0 0 / 38%),\r\n    0 16px 32px -20px rgb(0 0 0 / 55%);\r\n}\n.dsh-market-next__card:focus-visible{\r\n  outline: none;\r\n  border-color: var(--dshm-accent);\r\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dshm-accent) 24%, transparent), 0 1px 2px rgb(0 0 0 / 6%);\r\n}\n@supports not (color: color-mix(in srgb, red 50%, blue)){.dsh-market-next__card:focus-visible{\r\n    outline: 2px solid var(--dshm-accent);\r\n    outline-offset: 1px;\r\n  }}\n.dsh-market-next__card-top{\r\n  display: flex;\r\n  gap: 11px;\r\n  align-items: flex-start;\r\n  min-width: 0;\r\n}\n.dsh-market-next__avatar{\r\n  position: relative;\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  overflow: hidden;\r\n  background: var(--dshm-surface-2);\r\n  border: 1px solid var(--dshm-line);\r\n  box-sizing: border-box;\r\n}\n.dsh-market-next__avatar-img{\r\n  position: absolute;\r\n  inset: 0;\r\n  display: block;\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n  opacity: 0;\r\n  transition: opacity 160ms ease;\r\n}\n.dsh-market-next__avatar-img.is-loaded{\r\n  opacity: 1;\r\n}\n.dsh-market-next__tile{\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  font-weight: 600;\r\n  line-height: 1;\r\n  user-select: none;\r\n}\n.dsh-market-next__card-body{\r\n  min-width: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n  flex: 1 1 auto;\r\n}\n.dsh-market-next__card-title-row{\r\n  display: flex;\r\n  gap: 8px;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  min-width: 0;\r\n}\n.dsh-market-next__card-title{\r\n  margin: 0;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  line-height: 1.3;\r\n  \r\n  letter-spacing: -0.01em;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 1;\r\n  -webkit-box-orient: vertical;\r\n  min-width: 0;\r\n}\n.dsh-market-next__card-desc{\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  line-height: 1.55;\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n  min-height: 37px;\r\n}\n.dsh-market-next__add{\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 3px 10px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11px;\r\n  cursor: pointer;\r\n  transition: border-color 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__add:hover{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n}\n.dsh-market-next__card-meta{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  align-items: center;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  padding-top: 2px;\r\n}\n.dsh-market-next__stat{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__card--featured{\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__badge{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  padding: 1px 7px;\r\n  border-radius: 999px;\r\n  font-size: 10.5px;\r\n  border: 1px solid transparent;\r\n  white-space: nowrap;\r\n  line-height: 1.5;\r\n}\n.dsh-market-next__badge--level-l5,.dsh-market-next__badge--level-l4,.dsh-market-next__badge--level-l3,.dsh-market-next__badge--level-l2,.dsh-market-next__badge--level-l1,.dsh-market-next__badge--level-l0,.dsh-market-next__badge--level-plugin,.dsh-market-next__badge--level-app{\r\n  background: transparent;\r\n  border-style: solid;\r\n  border-width: 1px;\r\n  font-weight: 500;\r\n}\n.dsh-market-next__badge--level-l5{\r\n  color: var(--dshm-success);\r\n  border-color: var(--dshm-success);\r\n}\n.dsh-market-next__badge--level-l4{\r\n  color: var(--dshm-cyan);\r\n  border-color: var(--dshm-cyan);\r\n}\n.dsh-market-next__badge--level-l3{\r\n  color: var(--dshm-warn);\r\n  border-color: var(--dshm-warn);\r\n}\n.dsh-market-next__badge--level-l2{\r\n  color: var(--dshm-violet);\r\n  border-color: var(--dshm-violet);\r\n}\n.dsh-market-next__badge--level-l1{\r\n  color: var(--dshm-text-2);\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next__badge--level-l0{\r\n  color: var(--dshm-text-2);\r\n  border-color: var(--dshm-line-hi);\r\n  border-style: dashed;\r\n}\n.dsh-market-next__badge--level-plugin{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n  border-style: dashed;\r\n}\n.dsh-market-next__badge--level-app{\r\n  color: var(--dshm-text);\r\n  border-color: var(--dshm-text-2);\r\n  border-style: dashed;\r\n}\n.dsh-market-next__badge--risk-danger,.dsh-market-next__badge--health-danger{\r\n  background: transparent;\r\n  color: var(--dshm-danger);\r\n  border-color: var(--dshm-danger);\r\n}\n.dsh-market-next__badge--risk-warn{\r\n  background: transparent;\r\n  color: var(--dshm-warn);\r\n  border-color: var(--dshm-warn);\r\n}\n.dsh-market-next__badge--risk-ok{\r\n  background: transparent;\r\n  color: var(--dshm-success);\r\n  border-color: var(--dshm-success);\r\n}\n.dsh-market-next__badge--risk-pending{\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  border-color: var(--dshm-line-hi);\r\n  border-style: dashed;\r\n}\n.dsh-market-next__tag{\r\n  padding: 1px 7px;\r\n  border-radius: 5px;\r\n  border: 1px solid var(--dshm-line);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__card--skeleton{\r\n  cursor: default;\r\n  opacity: 0.75;\r\n}\n.dsh-market-next__card--skeleton:hover{\r\n  border-color: var(--dshm-line);\r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 6%), 0 10px 24px -18px rgb(0 0 0 / 22%);\r\n  transform: none;\r\n}\n.dsh-market-next__skeleton-avatar{\r\n  flex: 0 0 auto;\r\n  width: 40px;\r\n  height: 40px;\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__skeleton-avatar--lg{\r\n  width: 48px;\r\n  height: 48px;\r\n  border-radius: 12px;\r\n}\n.dsh-market-next__skeleton-bar{\r\n  display: block;\r\n  height: 11px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__skeleton-bar--title{\r\n  \r\n  width: 62%;\r\n  height: 18px;\r\n}\n.dsh-market-next__skeleton-bar--short{\r\n  width: 46%;\r\n}\n.dsh-market-next__skeleton-bar--meta{\r\n  width: 34%;\r\n}\n.dsh-market-next__skeleton-desc{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  \r\n  min-height: 37px;\r\n  padding-top: 3px;\r\n}\n[data-ds-dark-theme] .dsh-market-next:not([data-dshm-theme='light']) .dsh-market-next__skeleton,.dsh-market-next[data-dshm-theme='dark'] .dsh-market-next__skeleton{\r\n  box-shadow:\r\n    inset 0 1px 0 rgb(255 255 255 / 6%),\r\n    0 1px 2px rgb(0 0 0 / 32%),\r\n    0 2px 10px rgb(0 0 0 / 22%);\r\n}\n.dsh-market-next__installed{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\n.dsh-market-next__notice{\r\n  display: flex;\r\n  gap: 10px;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  padding: 9px 13px;\r\n  border-radius: 9px;\r\n  border: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface);\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__notice--ok{\r\n  border-color: var(--dshm-success);\r\n}\n.dsh-market-next__notice--warn{\r\n  border-color: var(--dshm-warn);\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next__notice--danger{\r\n  border-color: var(--dshm-danger);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__dismiss{\r\n  border: none;\r\n  background: transparent;\r\n  color: inherit;\r\n  font-size: 16px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n  padding: 0 2px;\r\n}\n.dsh-market-next__muted{\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__detail{\r\n  position: relative;\r\n  display: flex;\r\n  flex-direction: column;\r\n  flex: 0 0 auto;\r\n  max-width: 760px;\r\n  min-height: 100%;\r\n}\n.dsh-market-next__detail-close{\r\n  position: absolute;\r\n  top: -2px;\r\n  right: 0;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 30px;\r\n  height: 30px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font-size: 20px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n  transition: background 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__detail-close:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__detail-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  \r\n  padding-right: 36px;\r\n}\n.dsh-market-next__detail-avatar{\r\n  flex: 0 0 auto;\r\n  border-radius: 20px;\r\n  overflow: hidden;\r\n  box-shadow: 0 14px 34px -24px rgba(var(--dshm-shadow), calc(0.6 * var(--dshm-shadow-k)));\r\n}\n.dsh-market-next__detail-heading{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-heading h2{\r\n  margin: 0;\r\n  font-size: 20px;\r\n  font-weight: 650;\r\n  letter-spacing: -0.02em;\r\n  line-height: 1.25;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__detail-actions{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\n.dsh-market-next__detail-desc{\r\n  margin: 0;\r\n  line-height: 1.65;\r\n}\n.dsh-market-next__detail-chips{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next__detail-chip{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 9px;\r\n  padding: 9px 13px;\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n  font-size: 12.5px;\r\n  text-decoration: none;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__detail-chip-key{\r\n  flex: 0 0 auto;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-chip-out{\r\n  margin-left: auto;\r\n  color: var(--dshm-text-3);\r\n}\n.dsh-market-next__detail a{\r\n  color: var(--dshm-accent);\r\n  text-decoration: none;\r\n}\n.dsh-market-next__detail a:hover{\r\n  text-decoration: underline;\r\n}\n.dsh-market-next__detail-chips a.dsh-market-next__detail-chip{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__detail-chips a.dsh-market-next__detail-chip:hover{\r\n  background: var(--dshm-line);\r\n  text-decoration: none;\r\n}\n@media (max-width: 520px){}\n.dsh-market-next__overlay{\r\n  position: fixed;\r\n  inset: 0;\r\n  background: rgba(15, 23, 42, 0.38);\r\n  backdrop-filter: blur(4px);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 20px;\r\n  z-index: 40;\r\n}\n.dsh-market-next__dialog{\r\n  width: min(480px, 100%);\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 11px;\r\n  padding: 17px 19px;\r\n  border-radius: 12px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  background: var(--dshm-plate);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__dialog h3{\r\n  margin: 0;\r\n  font-size: 15px;\r\n}\n.dsh-market-next__dialog-body{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\n.dsh-market-next__dialog-body p{\r\n  margin: 0;\r\n}\n.dsh-market-next__dialog-body code{\r\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\r\n  font-size: 12px;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__dialog-actions{\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 7px;\r\n}\n.dsh-market-next__script-list{\r\n  margin: 0;\r\n  padding-left: 18px;\r\n}\n.dsh-market-next__footer{\r\n  margin-top: auto;\r\n  padding-top: 9px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 10px;\r\n  justify-content: space-between;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__licence{\r\n  color: inherit;\r\n  text-decoration: underline;\r\n  text-decoration-style: dotted;\r\n  text-underline-offset: 2px;\r\n}\n.dsh-market-next__licence:hover{\r\n  color: var(--dshm-text-1);\r\n  text-decoration-style: solid;\r\n}\n.dsh-market-next__rank{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__rank-list{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n  \r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__rank-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding-right: 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n  overflow: hidden;\r\n}\n.dsh-market-next__rank-main{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  \r\n  flex: 1 1 auto;\r\n  width: auto;\r\n  min-width: 0;\r\n  padding: 11px 14px;\r\n  border: none;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__rank-main:hover{\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__rank-index{\r\n  flex: 0 0 34px;\r\n  text-align: right;\r\n  font-variant-numeric: tabular-nums;\r\n  font-weight: 650;\r\n  font-size: 13px;\r\n  color: var(--dshm-text-2);\r\n  line-height: 1.35;\r\n}\n.dsh-market-next__rank-index--top{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next__rank-body{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n  min-width: 0;\r\n  flex: 1 1 auto;\r\n}\n.dsh-market-next__rank-title-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  \r\n  flex-wrap: wrap;\r\n  min-width: 0;\r\n}\n.dsh-market-next__rank-stats{\r\n  display: flex;\r\n  gap: 10px;\r\n  flex: 0 0 auto;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__rank .dsh-market-next__card-desc{\r\n  min-height: 0;\r\n  -webkit-line-clamp: 1;\r\n}\n.dsh-market-next__detail-overlay{\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 40;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n  background: rgb(0 0 0 / 42%);\r\n  backdrop-filter: blur(2px);\r\n}\n.dsh-market-next__detail-features h3,.dsh-market-next__detail-log h3{\r\n  margin: 0 0 10px;\r\n  font-size: 13px;\r\n  font-weight: 650;\r\n}\n.dsh-market-next__detail-feature{\r\n  display: grid;\r\n  grid-template-columns: 92px minmax(0, 1fr);\r\n  gap: 10px;\r\n  padding: 7px 0;\r\n  border-top: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__detail-feature:first-of-type{\r\n  border-top: none;\r\n}\n.dsh-market-next__detail-feature-key{\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  line-height: 1.7;\r\n}\n.dsh-market-next__detail-feature-value{\r\n  font-size: 12.5px;\r\n  line-height: 1.7;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-facts{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 4px 14px;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__detail-tags{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 5px;\r\n}\n.dsh-market-next__detail-tag{\r\n  padding: 2px 8px;\r\n  border-radius: 999px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  white-space: nowrap;\r\n}\n@media (max-width: 560px){.dsh-market-next__detail-overlay{\r\n    padding: 10px;\r\n  }\n.dsh-market-next__detail-sheet{\r\n    padding: 20px 18px 18px;\r\n    border-radius: 16px;\r\n  }\n.dsh-market-next__detail-feature{\r\n    grid-template-columns: minmax(0, 1fr);\r\n    gap: 2px;\r\n  }}\n.dsh-market-next__installed-counts strong{\r\n  color: var(--dshm-text);\r\n  font-weight: 650;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__installed-bar .dsh-market-next__search-wrap{\r\n  flex: 1 1 200px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next__installed-group{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__version{\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__row-detail dt{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__row-detail dd{\r\n  margin: 0;\r\n  color: var(--dshm-text);\r\n  word-break: break-word;\r\n}\n.dsh-market-next__switch{\r\n  position: relative;\r\n  flex: 0 0 auto;\r\n  width: 34px;\r\n  height: 20px;\r\n  padding: 0;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  cursor: pointer;\r\n  transition: background 0.14s ease, border-color 0.14s ease;\r\n}\n.dsh-market-next__switch-knob{\r\n  position: absolute;\r\n  top: 2px;\r\n  left: 2px;\r\n  width: 14px;\r\n  height: 14px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-surface);\r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 22%);\r\n  transition: transform 0.14s ease;\r\n}\n.dsh-market-next__switch--on{\r\n  background: var(--dshm-success);\r\n  border-color: var(--dshm-success);\r\n}\n.dsh-market-next__switch--on .dsh-market-next__switch-knob{\r\n  transform: translateX(14px);\r\n}\n.dsh-market-next__switch:disabled{\r\n  opacity: 0.45;\r\n  cursor: default;\r\n}\n.dsh-market-next__button--quiet{\r\n  border-color: transparent;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__button--quiet:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n@media (max-width: 560px){.dsh-market-next__row{\r\n    flex-direction: column;\r\n  }\n.dsh-market-next__row-actions{\r\n    width: 100%;\r\n    justify-content: flex-end;\r\n  }}\n.dsh-market-next--inline{\r\n  height: auto;\r\n  padding: 0;\r\n  overflow: visible;\r\n  background: transparent;\r\n  font-size: 13px;\r\n}\n.dsh-market-next__add-action{\r\n  display: flex;\r\n  flex-direction: row;\r\n  align-items: flex-start;\r\n  gap: 8px;\r\n  width: 100%;\r\n  padding: 8px 10px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: background 0.12s ease;\r\n}\n.dsh-market-next__add-action-icon{\r\n  flex: 0 0 auto;\r\n  margin-top: 2px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__add-action-body{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__add-action:hover,.dsh-market-next__add-action:focus-visible{\r\n  background: var(--dshm-surface-2);\r\n  outline: none;\r\n}\n.dsh-market-next__add-action-title{\r\n  font-weight: 550;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__add-action-desc{\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  line-height: 1.4;\r\n  display: -webkit-box;\r\n  -webkit-line-clamp: 2;\r\n  -webkit-box-orient: vertical;\r\n  overflow: hidden;\r\n}\n.dsh-market-next__detail-warn{\r\n  color: var(--dshm-danger);\r\n  font-weight: 550;\r\n}\n.dsh-market-next__skeleton-bar--metric{\r\n  width: 46px;\r\n  height: 15px;\r\n}\n.dsh-market-next__skeleton-bar--key{\r\n  width: 56px;\r\n}\n.dsh-market-next__skeleton-bar--value{\r\n  width: 62%;\r\n}\n.dsh-market-next__author-chip{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 2px 9px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n  transition: border-color 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__author-chip:hover{\r\n  border-color: var(--dshm-accent);\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next__chip-x{\r\n  font-size: 13px;\r\n  line-height: 1;\r\n  opacity: 0.7;\r\n}\n.dsh-market-next__detail-link{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-accent);\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-link:hover{\r\n  text-decoration: underline;\r\n}\n.dsh-market-next__detail-link-out{\r\n  font-size: 11px;\r\n  opacity: 0.8;\r\n}\n.dsh-market-next__author{\r\n  max-width: 640px;\r\n}\n.dsh-market-next__author-head{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 14px;\r\n  padding-bottom: 14px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__author-identity{\r\n  min-width: 0;\r\n}\n.dsh-market-next__author-identity h2{\r\n  margin: 0;\r\n  font-size: 17px;\r\n  font-weight: 650;\r\n  color: var(--dshm-text);\r\n  word-break: break-all;\r\n}\n.dsh-market-next__author-identity p{\r\n  margin: 3px 0 0;\r\n}\n.dsh-market-next__author-avatar{\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  overflow: hidden;\r\n  border: 1px solid var(--dshm-line);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__author-avatar img{\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n  display: block;\r\n}\n.dsh-market-next__author-avatar--tile{\r\n  color: var(--dshm-text-2);\r\n  font-weight: 650;\r\n  font-size: 15px;\r\n}\n.dsh-market-next__author-list{\r\n  display: flex;\r\n  flex-direction: column;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next__author-row{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  width: 100%;\r\n  padding: 12px 10px;\r\n  border: none;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: background 0.12s ease;\r\n}\n.dsh-market-next__author-row:hover{\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__author-row-main{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__author-row .dsh-market-next__card-desc{\r\n  -webkit-line-clamp: 1;\r\n  min-height: 0;\r\n  display: -webkit-box;\r\n  overflow: hidden;\r\n}\n.dsh-market-next__author-row-meta{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  flex: 0 0 auto;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  white-space: nowrap;\r\n  padding-top: 1px;\r\n}\n.dsh-market-next__author-row-num{\r\n  font-variant-numeric: tabular-nums;\r\n}\n@media (max-width: 520px){.dsh-market-next__author-row{\r\n    flex-direction: column;\r\n    gap: 6px;\r\n  }\n.dsh-market-next__author-row-meta{\r\n    padding-top: 0;\r\n  }}\n.dsh-market-next__detail-install{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  margin-top: 14px;\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__detail-install--active{\r\n  border-color: var(--dshm-line-hi);\r\n  background: var(--dshm-surface);\r\n}\n.dsh-market-next__detail-install-state{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 12.5px;\r\n  color: var(--dshm-text);\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-install-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__dot-state{\r\n  width: 7px;\r\n  height: 7px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-line-hi);\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__dot-state--on{\r\n  background: var(--dshm-success);\r\n}\n.dsh-market-next__dot-state--off{\r\n  background: var(--dshm-text-2);\r\n}\n.dsh-market-next__button--danger-text{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__button--danger-text:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__detail-alias{\r\n  margin: 3px 0 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__install-log{\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface-2);\r\n  overflow: hidden;\r\n}\n.dsh-market-next__install-log-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  padding: 6px 10px 6px 12px;\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__install-log-toggle{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 0;\r\n  border: none;\r\n  background: transparent;\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__install-log-toggle:hover .dsh-market-next__install-log-status{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__install-log-status{\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__install-log-copy{\r\n  flex: 0 0 auto;\r\n  font-size: 11.5px;\r\n  padding: 2px 8px;\r\n}\n.dsh-market-next__install-log-body{\r\n  margin: 0;\r\n  padding: 10px 12px;\r\n  max-height: 220px;\r\n  overflow: auto;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__install-log-body--empty{\r\n  font-family: inherit;\r\n  font-size: 12px;\r\n  color: var(--dshm-text-2);\r\n  white-space: normal;\r\n}\n.dsh-market-next__modal-overlay{\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 60;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px;\r\n  background: rgb(0 0 0 / 42%);\r\n  backdrop-filter: blur(2px);\r\n}\n.dsh-market-next__install-progress{\r\n  position: relative;\r\n  width: min(560px, 100%);\r\n  max-height: min(86vh, 820px);\r\n  display: flex;\r\n  flex-direction: column;\r\n  padding: 22px 24px 18px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 18px;\r\n  background: var(--dshm-surface);\r\n  box-shadow:\r\n    0 2px 6px rgb(0 0 0 / 8%),\r\n    0 40px 80px -48px rgb(0 0 0 / 55%);\r\n}\n.dsh-market-next__install-progress-head{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  padding: 4px 0 18px;\r\n}\n.dsh-market-next__install-progress-head h2{\r\n  margin: 0;\r\n  font-size: 17px;\r\n  font-weight: 650;\r\n  letter-spacing: -0.01em;\r\n}\n.dsh-market-next__spinner{\r\n  width: 22px;\r\n  height: 22px;\r\n  border: 2px solid var(--dshm-line-hi);\r\n  border-top-color: var(--dshm-accent);\r\n  border-radius: 50%;\r\n  animation: dsh-market-next-spin 0.9s linear infinite;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__install-progress-mark{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 22px;\r\n  height: 22px;\r\n  flex: 0 0 auto;\r\n  border: 1px solid transparent;\r\n  border-radius: 50%;\r\n  animation: dsh-market-next-mark-in 0.18s ease-out;\r\n}\n.dsh-market-next__install-progress-mark.is-done{\r\n  background: var(--dshm-success-soft);\r\n  border-color: color-mix(in srgb, var(--dshm-success), transparent 62%);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__install-progress-mark.is-failed{\r\n  background: var(--dshm-danger-soft);\r\n  border-color: color-mix(in srgb, var(--dshm-danger), transparent 62%);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__install-progress-mark.is-cancelled{\r\n  background: var(--dshm-surface-2);\r\n  border-color: var(--dshm-line-hi);\r\n  color: var(--dshm-idle);\r\n}\n.dsh-market-next__install-progress-mark-dash{\r\n  width: 9px;\r\n  height: 2px;\r\n  border-radius: 2px;\r\n  background: currentColor;\r\n}\n@keyframes dsh-market-next-mark-in{\r\n  from {\r\n    opacity: 0;\r\n    transform: scale(0.62);\r\n  }\r\n\r\n  to {\r\n    opacity: 1;\r\n    transform: scale(1);\r\n  }\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__install-progress-mark{\r\n    animation: none;\r\n  }}\n.dsh-market-next__install-progress-card{\r\n  padding: 16px 18px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 14px;\r\n  background: var(--dshm-surface-2);\r\n  text-align: center;\r\n}\n.dsh-market-next__install-progress-card h3{\r\n  margin: 0 0 6px;\r\n  font-size: 15px;\r\n  font-weight: 650;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__install-progress-card p{\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 12.5px;\r\n  line-height: 1.6;\r\n}\n.dsh-market-next__install-progress-meta{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 10px;\r\n  flex-wrap: wrap;\r\n  margin-top: 8px !important;\r\n  font-size: 11.5px !important;\r\n}\n.dsh-market-next__install-progress-spec{\r\n  font-family: var(--dshm-mono);\r\n  color: var(--dshm-text-3) !important;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__install-progress-error{\r\n  margin: 10px 0 0;\r\n  padding: 8px 10px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-danger);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__install-progress-probe{\r\n  margin: 10px 0 0;\r\n  padding: 8px 10px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface-2);\r\n  font-size: 11.5px;\r\n  line-height: 1.5;\r\n}\n.dsh-market-next__install-progress-probe.is-ok{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__install-progress-probe.is-warn{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next__install-progress-probe.is-fail{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__install-progress-bar{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  margin-top: 14px;\r\n}\n.dsh-market-next__install-progress-toggle{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 2px 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__install-progress-toggle:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__install-progress-caret{\r\n  font-size: 10px;\r\n  transition: transform 0.14s ease;\r\n  transform: rotate(180deg);\r\n}\n.dsh-market-next__install-progress-caret.is-open{\r\n  transform: rotate(0deg);\r\n}\n.dsh-market-next__install-progress-actions{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next__install-progress-log{\r\n  margin: 8px 0 0;\r\n  padding: 10px 12px;\r\n  max-height: 260px;\r\n  overflow: auto;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 10px;\r\n  background: var(--dshm-plate);\r\n  color: var(--dshm-text);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px;\r\n  line-height: 1.55;\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__install-progress-alias{\r\n  margin: 2px 0 0 !important;\r\n  font-family: var(--dshm-mono);\r\n  font-size: 11px !important;\r\n  color: var(--dshm-text-3) !important;\r\n  word-break: break-all;\r\n}\n.dsh-market-next__queue{\r\n  position: relative;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__queue-button{\r\n  gap: 6px;\r\n  padding-left: 9px;\r\n  padding-right: 10px;\r\n}\n.dsh-market-next__queue-label{\r\n  font-size: 12px;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__queue-count{\r\n  font-variant-numeric: tabular-nums;\r\n  font-weight: 650;\r\n}\n.dsh-market-next__queue-button.is-running{\r\n  border-color: var(--dshm-accent);\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next__queue-button.is-failed{\r\n  border-color: var(--dshm-danger);\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__queue-pop{\r\n  position: absolute;\r\n  top: calc(100% + 7px);\r\n  right: 0;\r\n  z-index: 30;\r\n  width: min(340px, 78vw);\r\n  padding: 6px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n  box-shadow:\r\n    0 2px 6px rgb(0 0 0 / 6%),\r\n    0 18px 40px -28px rgb(var(--dshm-shadow) / calc(0.9 * var(--dshm-shadow-k)));\r\n}\n.dsh-market-next__queue-head{\r\n  padding: 6px 8px 8px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next__queue-list{\r\n  display: flex;\r\n  flex-direction: column;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n  max-height: 320px;\r\n  overflow-y: auto;\r\n}\n.dsh-market-next__queue-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  border-radius: 8px;\r\n}\n.dsh-market-next__queue-row:hover{\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__queue-main{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  padding: 8px;\r\n  border: none;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__queue-title{\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n  color: var(--dshm-text);\r\n  font-size: 12px;\r\n}\n.dsh-market-next__queue-state{\r\n  flex: 0 0 auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  font-size: 11px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__queue-state.is-running{\r\n  color: var(--dshm-accent);\r\n}\n.dsh-market-next__queue-state.is-failed{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__queue-action{\r\n  flex: 0 0 auto;\r\n  padding: 4px 8px;\r\n  border: none;\r\n  border-radius: 6px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__queue-action:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__spinner--tiny{\r\n  width: 12px;\r\n  height: 12px;\r\n  border-width: 1.5px;\r\n}\n.dsh-market-next__run-dot{\r\n  width: 7px;\r\n  height: 7px;\r\n  border-radius: 50%;\r\n  background: var(--dshm-success);\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__run-dot.is-failed{\r\n  background: var(--dshm-danger);\r\n}\n.dsh-market-next__install-icon{\r\n  flex: 0 0 auto;\r\n  overflow: visible;\r\n  animation: dsh-market-next-drop 1.4s ease-in-out infinite;\r\n}\n@keyframes dsh-market-next-drop{\r\n  0%,\r\n  100% {\r\n    transform: translateY(-1px);\r\n    opacity: 0.55;\r\n  }\r\n\r\n  50% {\r\n    transform: translateY(2px);\r\n    opacity: 1;\r\n  }\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__install-icon{\r\n    animation: none;\r\n    opacity: 1;\r\n  }}\n.dsh-market-next__meta-actions{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  margin-left: auto;\r\n}\n.dsh-market-next__button--installed{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: 0 0 auto;\r\n  font-weight: 500;\r\n}\n.dsh-market-next__button--add{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: 0 0 auto;\r\n  background: var(--dshm-text);\r\n  border-color: var(--dshm-text);\r\n  color: var(--dshm-bg);\r\n  font-weight: 500;\r\n}\n.dsh-market-next__button--add:hover:not(:disabled){\r\n  background: var(--dshm-text);\r\n  border-color: var(--dshm-text);\r\n  opacity: 0.88;\r\n}\n.dsh-market-next--embedded{\r\n  height: auto;\r\n  overflow: visible;\r\n  padding: 0;\r\n  background: transparent;\r\n  gap: 14px;\r\n}\n.dsh-market-next__settings{\r\n  max-width: 560px;\r\n}\n.dsh-market-next__settings h2{\r\n  margin: 0 0 4px;\r\n  font-size: 17px;\r\n  font-weight: 650;\r\n}\n.dsh-market-next__settings-group{\r\n  margin-top: 18px;\r\n}\n.dsh-market-next__settings-group h3{\r\n  margin: 0 0 8px;\r\n  font-size: 12px;\r\n  font-weight: 650;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__settings-options{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n}\n.dsh-market-next__settings-option,.dsh-market-next__settings-option input,.dsh-market-next__settings-check{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 8px;\r\n  padding: 8px 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 9px;\r\n  background: var(--dshm-surface);\r\n  cursor: pointer;\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next__settings-option:has(input:checked){\r\n  border-color: var(--dshm-accent);\r\n}\n.dsh-market-next__settings-check input{\r\n  margin-top: 2px;\r\n  accent-color: var(--dshm-accent);\r\n}\n.dsh-market-next__settings-note{\r\n  display: block;\r\n  margin-top: 2px;\r\n  color: var(--dshm-text-3);\r\n  font-size: 11px;\r\n  font-family: var(--dshm-mono);\r\n  word-break: break-all;\r\n}\n.dsh-market-next__settings-input{\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  padding: 7px 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-size: 12px;\r\n}\n.dsh-market-next__settings-caveat{\r\n  margin: 8px 0 0;\r\n  padding: 8px 10px;\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  line-height: 1.55;\r\n}\n.dsh-market-next__settings-foot{\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  margin-top: 20px;\r\n}\n.dsh-market-next__install-progress-via{\r\n  margin: 8px 0 0;\r\n  text-align: center;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-accent-text);\r\n}\n.dsh-market-next__title{\r\n  margin: 0;\r\n  flex: 0 1 auto;\r\n  min-width: 0;\r\n  font-size: 15px;\r\n  font-weight: 650;\r\n  letter-spacing: -0.01em;\r\n  line-height: 1.35;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__settings-subhead{\r\n  margin-top: 16px !important;\r\n}\n.dsh-market-next__settings-presets{\r\n  display: flex;\r\n  gap: 6px;\r\n  margin-top: 6px;\r\n}\n.dsh-market-next__brand{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1px;\r\n  min-width: 0;\r\n  flex: 0 1 auto;\r\n}\n.dsh-market-next__subtitle{\r\n  margin: 0;\r\n  font-size: 11px;\r\n  line-height: 1.3;\r\n  color: var(--dshm-text-2);\r\n  letter-spacing: 0.01em;\r\n}\n.dsh-market-next__installed{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 16px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__installed-group{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__installed-group h3{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  margin: 2px 0 0;\r\n  font-size: 11.5px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.02em;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__group-count{\r\n  padding: 0 6px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-weight: 600;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__bundle{\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface);\r\n  box-shadow: 0 1px 2px rgb(0 0 0 / 4%);\r\n  transition: border-color 0.12s ease;\r\n}\n.dsh-market-next__bundle:hover{\r\n  border-color: var(--dshm-line-hi);\r\n}\n.dsh-market-next__bundle--off{\r\n  background: var(--dshm-plate);\r\n}\n.dsh-market-next__bundle-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 12px;\r\n  padding: 12px 14px;\r\n}\n.dsh-market-next__bundle-tile{\r\n  flex: 0 0 auto;\r\n  width: 34px;\r\n  height: 34px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 9px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-size: 12px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next__bundle-identity{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n}\n.dsh-market-next__bundle-title{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  flex-wrap: wrap;\r\n  min-width: 0;\r\n}\n.dsh-market-next__bundle-name{\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n  color: var(--dshm-text);\r\n  word-break: break-all;\r\n}\n.dsh-market-next__bundle-desc{\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  line-height: 1.45;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__bundle-facts{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex-wrap: wrap;\r\n  margin: 2px 0 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__bundle-status{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  color: var(--dshm-text-2);\r\n  font-weight: 550;\r\n}\n.dsh-market-next__bundle-status.is-on{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__bundle-status.is-on .dsh-market-next__dot-state{\r\n  background: var(--dshm-success);\r\n}\n.dsh-market-next__bundle-path{\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  color: var(--dshm-text-3);\r\n  word-break: break-all;\r\n}\n.dsh-market-next__bundle-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: 0 0 auto;\r\n  padding-top: 2px;\r\n}\n.dsh-market-next__bundle-more{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 24px;\r\n  height: 24px;\r\n  padding: 0;\r\n  border: 1px solid transparent;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  cursor: pointer;\r\n  transition: background 0.12s ease, color 0.12s ease;\r\n}\n.dsh-market-next__bundle-more:hover:not(:disabled){\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__bundle-more:disabled{\r\n  opacity: 0.35;\r\n  cursor: default;\r\n}\n.dsh-market-next__bundle-more[aria-expanded='true'] svg{\r\n  transform: rotate(180deg);\r\n}\n.dsh-market-next__bundle-parts{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  margin: 0 14px;\r\n  padding: 10px 0 12px;\r\n  border-top: 1px dashed var(--dshm-line);\r\n}\n.dsh-market-next__bundle-part{\r\n  display: flex;\r\n  gap: 10px;\r\n  align-items: baseline;\r\n}\n.dsh-market-next__bundle-part-key{\r\n  flex: 0 0 auto;\r\n  width: 56px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__bundle-chips{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 4px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__bundle-chip{\r\n  padding: 1px 7px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n  line-height: 1.6;\r\n}\n.dsh-market-next__bundle-parts-foot{\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 6px;\r\n  margin-top: 2px;\r\n}\n.dsh-market-next__empty{\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 48px 20px;\r\n  text-align: center;\r\n}\n.dsh-market-next__empty-title{\r\n  margin: 0;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__segmented--views{\r\n  flex: 0 0 auto;\r\n}\n.dsh-market-next__dialog-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n}\n.dsh-market-next__dialog-close{\r\n  flex: 0 0 auto;\r\n  width: 26px;\r\n  height: 26px;\r\n  padding: 0;\r\n  border: none;\r\n  border-radius: 7px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font-size: 18px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__dialog-close:hover{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__add-form-row{\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__add-guide-toggle{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  padding: 2px 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__add-guide-toggle:hover{\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__add-guide-toggle svg{\r\n  transition: transform 0.14s ease;\r\n}\n.dsh-market-next__add-guide-toggle.is-open svg{\r\n  transform: rotate(90deg);\r\n}\n.dsh-market-next__add-source{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: 0 0 auto;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__add-source-select{\r\n  padding: 4px 8px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 8px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__add-guide{\r\n  padding: 10px 12px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: 10px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__add-guide ul{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n  margin: 0 0 6px;\r\n  padding: 0;\r\n  list-style: none;\r\n  font-size: 11.5px;\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__add-guide code{\r\n  margin-right: 4px;\r\n  padding: 1px 6px;\r\n  border-radius: 5px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text);\r\n  font-family: var(--dshm-mono);\r\n  font-size: 10.5px;\r\n}\n.dsh-market-next__add-guide p{\r\n  margin: 0;\r\n  font-size: 11px;\r\n}\n.dsh-market-next__add-warning{\r\n  margin: 0;\r\n  padding: 10px 12px;\r\n  border-left: 2px solid var(--dshm-warn);\r\n  border-radius: 0 8px 8px 0;\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n}\n.dsh-market-next__button--block{\r\n  display: flex;\r\n  width: 100%;\r\n  justify-content: center;\r\n  padding: 9px 14px;\r\n}\n.dsh-market-next__to-top{\r\n  position: sticky;\r\n  bottom: 8px;\r\n  z-index: 5;\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  align-items: center;\r\n  height: 44px;\r\n  pointer-events: none;\r\n}\n.dsh-market-next__to-top-button{\r\n  pointer-events: auto;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 7px 13px 7px 11px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: var(--dshm-surface);\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 550;\r\n  line-height: 1;\r\n  white-space: nowrap;\r\n  box-shadow: 0 3px 10px rgb(0 0 0 / 14%);\r\n  cursor: pointer;\r\n  transition: color 0.12s ease, border-color 0.12s ease, transform 0.12s ease;\r\n}\n.dsh-market-next__to-top-button:hover{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n  transform: translateY(-1px);\r\n}\n.dsh-market-next__to-top-button:active{\r\n  transform: translateY(0);\r\n}\n@media (prefers-reduced-motion: reduce){.dsh-market-next__to-top-button{\r\n    transition: none;\r\n  }}\n.dsh-market-next__rank-install{\r\n  flex: 0 0 auto;\r\n  padding: 4px 11px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 999px;\r\n  background: transparent;\r\n  color: var(--dshm-text-2);\r\n  font: inherit;\r\n  font-size: 11px;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  opacity: 0;\r\n  transition: opacity 0.12s ease, color 0.12s ease, border-color 0.12s ease;\r\n}\n.dsh-market-next__rank-row:hover .dsh-market-next__rank-install,.dsh-market-next__rank-install:focus-visible{\r\n  opacity: 1;\r\n}\n.dsh-market-next__rank-install:hover{\r\n  color: var(--dshm-accent);\r\n  border-color: var(--dshm-accent);\r\n}\n@media (hover: none){.dsh-market-next__rank-install{\r\n    opacity: 1;\r\n  }}\n.dsh-market-next__card-mark{\r\n  position: absolute;\r\n  top: 9px;\r\n  right: 9px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  padding: 2px 7px 2px 6px;\r\n  border-radius: 999px;\r\n  background: var(--dshm-success-soft);\r\n  color: var(--dshm-success);\r\n  font-size: 10.5px;\r\n  font-weight: 650;\r\n  line-height: 1.6;\r\n  white-space: nowrap;\r\n  pointer-events: none;\r\n}\n.dsh-market-next__card-mark--builtin{\r\n  background: var(--dshm-surface-2);\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__card--marked .dsh-market-next__card-title-row{\r\n  padding-right: 44px;\r\n}\n.dsh-market-next__card--featured.dsh-market-next__card--marked .dsh-market-next__card-title-row{\r\n  padding-right: 52px;\r\n}\n.dsh-market-next__detail-head{\r\n  flex: none;\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 14px;\r\n  padding: 12px 36px 12px 0;\r\n  background: var(--dshm-bg);\r\n  border-bottom: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__detail-heading{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-heading h2{\r\n  margin: 0;\r\n  font-size: 20px;\r\n  font-weight: 650;\r\n  line-height: 1.25;\r\n  letter-spacing: -0.01em;\r\n  word-break: break-word;\r\n}\n.dsh-market-next__detail-byline{\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 6px 10px;\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-author{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dshm-text);\r\n  font: inherit;\r\n  font-weight: 550;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-author:hover{\r\n  color: var(--dshm-accent);\r\n  text-decoration: underline;\r\n}\n.dsh-market-next__detail-body{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 18px;\r\n  padding: 16px 0 8px;\r\n}\n.dsh-market-next__detail-desc{\r\n  margin: 0;\r\n  color: var(--dshm-text);\r\n  font-size: 13.5px;\r\n  line-height: 1.65;\r\n  max-width: 68ch;\r\n}\n.dsh-market-next__detail-factrow{\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));\r\n  border-block: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__detail-fact{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  padding: 12px 14px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-fact:first-child{\r\n  padding-inline-start: 0;\r\n}\n.dsh-market-next__detail-fact + .dsh-market-next__detail-fact{\r\n  border-inline-start: 1px solid var(--dshm-line);\r\n}\n.dsh-market-next__detail-fact-k{\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  letter-spacing: 0.02em;\r\n}\n.dsh-market-next__detail-fact-v{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 3px;\r\n  font-size: 19px;\r\n  font-weight: 650;\r\n  line-height: 1.25;\r\n  letter-spacing: -0.01em;\r\n  font-variant-numeric: tabular-nums;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next__detail-fact-v small{\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  font-weight: 400;\r\n}\n.dsh-market-next__detail-label{\r\n  margin: 0 0 8px;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.06em;\r\n  text-transform: uppercase;\r\n}\n.dsh-market-next__detail-verdict-card{\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr) auto;\r\n  align-items: center;\r\n  gap: 14px;\r\n  padding: 13px 16px;\r\n  border: 1px solid var(--dshm-line-hi);\r\n  border-radius: 12px;\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__detail-verdict-grade{\r\n  font-size: 17px;\r\n  font-weight: 700;\r\n  letter-spacing: -0.01em;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-verdict-main{\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-verdict-title{\r\n  margin: 0;\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n}\n.dsh-market-next__detail-verdict-sub{\r\n  margin: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n  font-variant-numeric: tabular-nums;\r\n}\n.dsh-market-next__detail-verdict-when{\r\n  color: var(--dshm-text-2);\r\n  font-size: 11px;\r\n  text-align: end;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-verdict-card.is-ok{\r\n  border-color: color-mix(in srgb, var(--dshm-success), transparent 66%);\r\n  background: color-mix(in srgb, var(--dshm-success), transparent 94%);\r\n}\n.dsh-market-next__detail-verdict-card.is-ok .dsh-market-next__detail-verdict-grade{\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__detail-verdict-card.is-warn{\r\n  border-color: color-mix(in srgb, var(--dshm-warn), transparent 64%);\r\n  background: color-mix(in srgb, var(--dshm-warn), transparent 94%);\r\n}\n.dsh-market-next__detail-verdict-card.is-warn .dsh-market-next__detail-verdict-grade{\r\n  color: var(--dshm-warn);\r\n}\n.dsh-market-next__detail-verdict-card.is-danger{\r\n  border-color: color-mix(in srgb, var(--dshm-danger), transparent 60%);\r\n  background: color-mix(in srgb, var(--dshm-danger), transparent 93%);\r\n}\n.dsh-market-next__detail-verdict-card.is-danger .dsh-market-next__detail-verdict-grade{\r\n  color: var(--dshm-danger);\r\n}\n.dsh-market-next__detail-verdict-card.is-pending .dsh-market-next__detail-verdict-grade{\r\n  color: var(--dshm-text-2);\r\n}\n.dsh-market-next__detail-foot{\r\n  flex: none;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  margin-top: auto;\r\n  padding: 11px 0 12px;\r\n  border-top: 1px solid var(--dshm-line);\r\n  background: var(--dshm-bg);\r\n}\n.dsh-market-next__detail-foot-state{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  min-width: 0;\r\n  color: var(--dshm-text-2);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-foot-text{\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\n.dsh-market-next__detail-foot-link{\r\n  color: var(--dshm-accent);\r\n  text-decoration: none;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-foot-link:hover{\r\n  text-decoration: underline;\r\n}\n.dsh-market-next__detail-foot-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex-wrap: wrap;\r\n}\n@media (max-width: 560px){.dsh-market-next__detail-verdict-card{\r\n    grid-template-columns: auto minmax(0, 1fr);\r\n  }\n.dsh-market-next__detail-verdict-when{\r\n    display: none;\r\n  }}\n.dsh-market-next__detail-sheet{\r\n  --dsv-surface: #ffffff;\r\n  --dsv-surface-warm: #f1f5f9;\r\n  --dsv-bg: #f4f6fa;\r\n  --dsv-fg: #0f172a;\r\n  --dsv-fg-2: #334155;\r\n  --dsv-muted: #64748b;\r\n  --dsv-border: #e2e8f0;\r\n  --dsv-border-soft: #eef2f6;\r\n  --dsv-accent: #2563eb;\r\n  --dsv-accent-on: #ffffff;\r\n  --dsv-success: #16a34a;\r\n  --dsv-warn: #b45309;\r\n  --dsv-danger: #dc2626;\r\n  width: min(900px, 94vw);\r\n  max-height: min(calc(100vh - 48px), 720px);\r\n  padding: 0;\r\n  overflow: hidden;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 20px;\r\n  background: var(--dsv-surface);\r\n  color: var(--dsv-fg);\r\n  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.16);\r\n}\n.dsh-market-next__detail{\r\n  display: grid;\r\n  grid-template-rows: auto minmax(0, 1fr) auto auto;\r\n  max-height: min(calc(100vh - 48px), 720px);\r\n  max-width: none;\r\n  height: auto;\r\n  position: relative;\r\n}\n.dsh-market-next__detail-head{\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 16px;\r\n  padding: 34px 40px 26px;\r\n  border-bottom: 1px solid var(--dsv-border-soft);\r\n}\n.dsh-market-next__detail-icon{\r\n  flex: none;\r\n  width: 56px;\r\n  height: 56px;\r\n  display: grid;\r\n  place-items: center;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 14px;\r\n  background: var(--dsv-surface-warm);\r\n  overflow: hidden;\r\n}\n.dsh-market-next__detail-head-main{\r\n  min-width: 0;\r\n  flex: 1;\r\n}\n.dsh-market-next__detail-title-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-width: 0;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__detail-title{\r\n  margin: 0;\r\n  font-family: 'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', SimSun, Georgia, serif;\r\n  font-size: 26px;\r\n  line-height: 1.15;\r\n  font-weight: 600;\r\n  letter-spacing: -0.01em;\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-ver{\r\n  flex: none;\r\n  padding: 1px 7px;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 9999px;\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg-2);\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 11px;\r\n  font-weight: 500;\r\n  font-variant-numeric: tabular-nums;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-gh{\r\n  flex: none;\r\n  width: 32px;\r\n  height: 32px;\r\n  display: grid;\r\n  place-items: center;\r\n  border-radius: 8px;\r\n  color: var(--dsv-muted);\r\n  transition: background-color 0.14s ease, color 0.14s ease;\r\n}\n.dsh-market-next__detail-gh:hover{\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-gh svg{\r\n  width: 20px;\r\n  height: 20px;\r\n  display: block;\r\n}\n.dsh-market-next__detail-byline{\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin: 6px 0 0;\r\n  color: var(--dsv-muted);\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next__detail-author{\r\n  padding: 0;\r\n  border: none;\r\n  background: transparent;\r\n  color: var(--dsv-fg-2);\r\n  font: inherit;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-author:hover{\r\n  color: var(--dsv-accent);\r\n}\n.dsh-market-next__detail-dot{\r\n  width: 3px;\r\n  height: 3px;\r\n  border-radius: 50%;\r\n  background: var(--dsv-border);\r\n}\n.dsh-market-next__detail-close{\r\n  flex: none;\r\n  width: 44px;\r\n  height: 44px;\r\n  margin: -8px -8px 0 0;\r\n  display: grid;\r\n  place-items: center;\r\n  border: none;\r\n  border-radius: 10px;\r\n  background: transparent;\r\n  color: var(--dsv-muted);\r\n  cursor: pointer;\r\n  transition: background-color 0.14s ease, color 0.14s ease;\r\n}\n.dsh-market-next__detail-close:hover{\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-close svg{\r\n  width: 20px;\r\n  height: 20px;\r\n}\n.dsh-market-next__detail-body{\r\n  padding: 30px 40px 26px;\r\n  overflow-y: auto;\r\n  overscroll-behavior: contain;\r\n  display: grid;\r\n  gap: 28px;\r\n  align-content: start;\r\n  grid-auto-rows: max-content;\r\n  min-height: 0;\r\n}\n.dsh-market-next__detail-desc{\r\n  margin: 0;\r\n  color: var(--dsv-fg-2);\r\n  font-size: 15px;\r\n  line-height: 1.65;\r\n  max-width: 68ch;\r\n}\n.dsh-market-next__detail-factrow{\r\n  display: grid;\r\n  grid-template-columns: repeat(4, minmax(0, 1fr)) auto;\r\n  border-block: 1px solid var(--dsv-border-soft);\r\n}\n.dsh-market-next__detail-fact{\r\n  display: grid;\r\n  gap: 2px;\r\n  padding: 12px 16px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-fact:first-child{\r\n  padding-inline-start: 0;\r\n}\n.dsh-market-next__detail-fact + .dsh-market-next__detail-fact,.dsh-market-next__detail-fact-author{\r\n  border-inline-start: 1px solid var(--dsv-border-soft);\r\n}\n.dsh-market-next__detail-fact-k{\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n  letter-spacing: 0.04em;\r\n}\n.dsh-market-next__detail-fact-v{\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 4px;\r\n  font-size: 20px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.01em;\r\n  line-height: 1.25;\r\n  color: var(--dsv-fg);\r\n  font-variant-numeric: tabular-nums;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-fact-v small{\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n  font-weight: 400;\r\n  letter-spacing: 0;\r\n}\n.dsh-market-next__detail-fact-v .is-good{\r\n  color: var(--dsv-success);\r\n}\n.dsh-market-next__detail-star{\r\n  color: var(--dsv-muted);\r\n  font-size: 12px;\r\n  margin-inline-end: 2px;\r\n}\n.dsh-market-next__detail-lvl{\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-lvl[data-lvl='4']{\r\n  color: var(--dsv-accent);\r\n}\n.dsh-market-next__detail-lvl[data-lvl='5']{\r\n  color: var(--dsv-success);\r\n}\n.dsh-market-next__detail-lvl.is-bad,.dsh-market-next__detail-fact-v small.is-bad{\r\n  color: var(--dsv-danger);\r\n}\n.dsh-market-next__detail-fact-author{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 8px 0 8px 16px;\r\n  border: none;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-avatar{\r\n  flex: none;\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 50%;\r\n  display: grid;\r\n  place-items: center;\r\n  background: color-mix(in oklab, var(--dsv-accent), transparent 82%);\r\n  color: var(--dsv-accent);\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n}\n.dsh-market-next__detail-author-main{\r\n  display: grid;\r\n  gap: 1px;\r\n  min-width: 0;\r\n}\n.dsh-market-next__detail-author-name{\r\n  font-size: 12.5px;\r\n  font-weight: 600;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  max-width: 120px;\r\n}\n.dsh-market-next__detail-author-k{\r\n  color: var(--dsv-muted);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__detail-label{\r\n  margin: 0 0 10px;\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  color: var(--dsv-muted);\r\n  letter-spacing: 0.08em;\r\n  text-transform: uppercase;\r\n}\n.dsh-market-next__detail-audit{\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr) auto;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 14px 16px;\r\n  border: 1px solid color-mix(in oklab, var(--dsv-success), transparent 68%);\r\n  border-radius: 12px;\r\n  background: color-mix(in oklab, var(--dsv-success), transparent 94%);\r\n}\n.dsh-market-next__detail-audit-grade{\r\n  min-width: 30px;\r\n  font-family: 'Songti SC', 'Noto Serif SC', Georgia, serif;\r\n  font-size: 38px;\r\n  line-height: 1;\r\n  font-weight: 600;\r\n  letter-spacing: -0.02em;\r\n  color: var(--dsv-success);\r\n}\n.dsh-market-next__detail-audit-title{\r\n  margin: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-audit-sub{\r\n  margin: 3px 0 0;\r\n  color: var(--dsv-fg-2);\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next__detail-audit-when{\r\n  display: grid;\r\n  gap: 2px;\r\n  justify-items: end;\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n  text-align: end;\r\n  white-space: nowrap;\r\n  text-decoration: none;\r\n}\n.dsh-market-next__detail-audit-link{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  color: var(--dsv-accent);\r\n  font-weight: 500;\r\n}\n.dsh-market-next__detail-audit-when:hover .dsh-market-next__detail-audit-link{\r\n  text-decoration: underline;\r\n  text-underline-offset: 3px;\r\n}\n.dsh-market-next__detail-audit.is-warn{\r\n  border-color: color-mix(in oklab, var(--dsv-warn), transparent 66%);\r\n  background: color-mix(in oklab, var(--dsv-warn), transparent 94%);\r\n}\n.dsh-market-next__detail-audit.is-warn .dsh-market-next__detail-audit-grade{\r\n  color: var(--dsv-warn);\r\n}\n.dsh-market-next__detail-audit.is-danger{\r\n  border-color: color-mix(in oklab, var(--dsv-danger), transparent 66%);\r\n  background: color-mix(in oklab, var(--dsv-danger), transparent 94%);\r\n}\n.dsh-market-next__detail-audit.is-danger .dsh-market-next__detail-audit-grade{\r\n  color: var(--dsv-danger);\r\n}\n.dsh-market-next__detail-audit.is-info{\r\n  border-color: color-mix(in oklab, var(--dsv-accent), transparent 68%);\r\n  background: color-mix(in oklab, var(--dsv-accent), transparent 94%);\r\n}\n.dsh-market-next__detail-audit.is-info .dsh-market-next__detail-audit-grade{\r\n  color: var(--dsv-accent);\r\n}\n.dsh-market-next__detail-audit.is-pending{\r\n  border-color: var(--dsv-border);\r\n  background: var(--dsv-surface-warm);\r\n}\n.dsh-market-next__detail-audit.is-pending .dsh-market-next__detail-audit-grade{\r\n  color: var(--dsv-muted);\r\n}\n.dsh-market-next__detail-caps{\r\n  display: grid;\r\n  gap: 9px;\r\n  margin: 0;\r\n  padding: 0;\r\n  list-style: none;\r\n}\n.dsh-market-next__detail-caps li{\r\n  display: grid;\r\n  grid-template-columns: 18px minmax(0, 1fr);\r\n  gap: 10px;\r\n  color: var(--dsv-fg-2);\r\n  font-size: 14px;\r\n  line-height: 1.55;\r\n}\n.dsh-market-next__detail-caps svg{\r\n  margin-top: 3px;\r\n  color: var(--dsv-success);\r\n}\n.dsh-market-next__detail-meta{\r\n  margin: 0;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-sep{\r\n  color: var(--dsv-border);\r\n}\n.dsh-market-next__detail-src{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  color: var(--dsv-accent);\r\n  text-decoration: none;\r\n}\n.dsh-market-next__detail-src:hover{\r\n  color: color-mix(in oklab, var(--dsv-accent), black 8%);\r\n  text-decoration: underline;\r\n  text-underline-offset: 3px;\r\n}\n.dsh-market-next__detail-foot{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 16px;\r\n  padding: 22px 40px;\r\n  border-top: 1px solid var(--dsv-border-soft);\r\n  background: var(--dsv-surface);\r\n}\n.dsh-market-next__detail-foot-left{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  min-width: 0;\r\n  flex-wrap: wrap;\r\n}\n.dsh-market-next__detail-vdd{\r\n  position: relative;\r\n}\n.dsh-market-next__detail-vbtn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-height: 44px;\r\n  padding: 0 10px 0 12px;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 9px;\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg);\r\n  font: inherit;\r\n  cursor: pointer;\r\n  transition: border-color 0.14s ease;\r\n}\n.dsh-market-next__detail-vbtn:hover:not(:disabled){\r\n  border-color: color-mix(in oklab, var(--dsv-accent), transparent 55%);\r\n}\n.dsh-market-next__detail-vbtn:disabled{\r\n  opacity: 0.6;\r\n  cursor: default;\r\n}\n.dsh-market-next__detail-vlabel{\r\n  color: var(--dsv-muted);\r\n  font-size: 11.5px;\r\n}\n.dsh-market-next__detail-vmono{\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 12.5px;\r\n  font-weight: 500;\r\n}\n.dsh-market-next__detail-vbtn .dsh-market-next__detail-lvl{\r\n  font-size: 12.5px;\r\n  font-weight: 700;\r\n}\n.dsh-market-next__detail-chev{\r\n  color: var(--dsv-muted);\r\n  transition: transform 0.14s ease;\r\n}\n.dsh-market-next__detail-vbtn[aria-expanded='true'] .dsh-market-next__detail-chev{\r\n  transform: rotate(180deg);\r\n}\n.dsh-market-next__detail-vmenu{\r\n  position: absolute;\r\n  left: 0;\r\n  bottom: calc(100% + 8px);\r\n  z-index: 6;\r\n  width: min(304px, calc(100vw - 40px));\r\n  padding: 4px;\r\n  border: 1px solid var(--dsv-border);\r\n  border-radius: 12px;\r\n  background: var(--dsv-surface);\r\n  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.16);\r\n}\n.dsh-market-next__detail-vmenu-head{\r\n  margin: 0 0 4px;\r\n  padding: 8px 10px 6px;\r\n  border-bottom: 1px solid var(--dsv-border-soft);\r\n  color: var(--dsv-muted);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__detail-vlist{\r\n  display: grid;\r\n  gap: 2px;\r\n  margin: 0;\r\n  padding: 0;\r\n  max-height: min(340px, 60vh);\r\n  overflow-y: auto;\r\n  list-style: none;\r\n}\n.dsh-market-next__detail-vlist li{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  min-height: 54px;\r\n  padding: 8px 10px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-vlist li:hover,.dsh-market-next__detail-vlist li:focus{\r\n  background: var(--dsv-surface-warm);\r\n}\n.dsh-market-next__detail-vlist li[aria-selected='true']{\r\n  background: color-mix(in oklab, var(--dsv-accent), transparent 90%);\r\n}\n.dsh-market-next__detail-vwrap{\r\n  display: grid;\r\n  gap: 2px;\r\n  min-width: 0;\r\n  flex: 1;\r\n}\n.dsh-market-next__detail-vline{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\n.dsh-market-next__detail-v{\r\n  font-family: ui-monospace, Menlo, Consolas, monospace;\r\n  font-size: 12.5px;\r\n}\n.dsh-market-next__detail-tag{\r\n  color: var(--dsv-muted);\r\n  font-size: 10.5px;\r\n}\n.dsh-market-next__detail-vmeta{\r\n  color: var(--dsv-muted);\r\n  font-size: 11px;\r\n}\n.dsh-market-next__detail-vlist li.is-off .dsh-market-next__detail-v{\r\n  text-decoration: line-through;\r\n  opacity: 0.65;\r\n}\n.dsh-market-next__detail-vlist li .dsh-market-next__detail-lvl{\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n}\n.dsh-market-next__detail-actions{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  margin-inline-start: auto;\r\n}\n.dsh-market-next__detail-btn{\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  min-height: 44px;\r\n  padding: 0 20px;\r\n  border: 1px solid transparent;\r\n  border-radius: 10px;\r\n  font: 600 14px/1 inherit;\r\n  font-family: inherit;\r\n  cursor: pointer;\r\n  transition: background-color 0.14s ease, color 0.14s ease, transform 0.14s ease;\r\n}\n.dsh-market-next__detail-btn--primary{\r\n  min-width: 128px;\r\n  background: var(--dsv-accent);\r\n  color: var(--dsv-accent-on);\r\n}\n.dsh-market-next__detail-btn--primary:hover:not(:disabled){\r\n  background: color-mix(in oklab, var(--dsv-accent), black 8%);\r\n}\n.dsh-market-next__detail-btn--primary:active:not(:disabled){\r\n  transform: translateY(1px);\r\n}\n.dsh-market-next__detail-btn--danger{\r\n  background: var(--dsv-danger);\r\n  color: var(--dsv-accent-on);\r\n}\n.dsh-market-next__detail-btn:disabled{\r\n  background: var(--dsv-surface-warm);\r\n  border-color: var(--dsv-border);\r\n  color: var(--dsv-muted);\r\n  cursor: not-allowed;\r\n  transform: none;\r\n}\n.dsh-market-next__detail-btn-ghost{\r\n  min-height: 40px;\r\n  padding: 0 12px;\r\n  border: none;\r\n  border-radius: 10px;\r\n  background: transparent;\r\n  color: var(--dsv-fg-2);\r\n  font: inherit;\r\n  font-size: 14px;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-btn-ghost:hover:not(:disabled){\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg);\r\n}\n.dsh-market-next__detail-btn-ghost:disabled{\r\n  color: var(--dsv-muted);\r\n  cursor: not-allowed;\r\n}\n.dsh-market-next__detail .dsh-market-next__notice{\r\n  border-color: var(--dsv-border);\r\n  background: var(--dsv-surface-warm);\r\n  color: var(--dsv-fg-2);\r\n}\n.dsh-market-next__detail .dsh-market-next__muted{\r\n  color: var(--dsv-muted);\r\n}\n@media (max-width: 720px){.dsh-market-next__detail-sheet{\r\n    width: 100vw;\r\n    max-width: 100vw;\r\n    height: 100dvh;\r\n    max-height: 100dvh;\r\n    border: 0;\r\n    border-radius: 0;\r\n  }\n.dsh-market-next__detail{\r\n    max-height: 100dvh;\r\n    height: 100dvh;\r\n  }\n.dsh-market-next__detail-head{\r\n    padding: 16px 20px 14px;\r\n    gap: 12px;\r\n  }\n.dsh-market-next__detail-icon{\r\n    width: 48px;\r\n    height: 48px;\r\n    border-radius: 12px;\r\n  }\n.dsh-market-next__detail-title{\r\n    font-size: 22px;\r\n  }\n.dsh-market-next__detail-body{\r\n    padding: 16px 20px 12px;\r\n    gap: 18px;\r\n  }\n.dsh-market-next__detail-desc{\r\n    font-size: 14.5px;\r\n  }\n.dsh-market-next__detail-factrow{\r\n    grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  }\n.dsh-market-next__detail-fact{\r\n    padding: 10px 12px;\r\n  }\n.dsh-market-next__detail-fact:nth-child(3),.dsh-market-next__detail-fact:nth-child(4){\r\n    border-top: 1px solid var(--dsv-border-soft);\r\n  }\n.dsh-market-next__detail-fact-author{\r\n    grid-column: 1 / -1;\r\n    border-inline-start: 0;\r\n    border-top: 1px solid var(--dsv-border-soft);\r\n    padding: 10px 12px;\r\n  }\n.dsh-market-next__detail-fact-v{\r\n    font-size: 17px;\r\n    flex-wrap: wrap;\r\n  }\n.dsh-market-next__detail-audit{\r\n    grid-template-columns: auto minmax(0, 1fr);\r\n    padding: 12px 14px;\r\n  }\n.dsh-market-next__detail-audit-when{\r\n    grid-column: 1 / -1;\r\n    justify-items: start;\r\n    text-align: start;\r\n    margin-top: 2px;\r\n  }\n.dsh-market-next__detail-foot{\r\n    padding: 12px 20px;\r\n    gap: 10px;\r\n    flex-wrap: wrap;\r\n  }\n.dsh-market-next__detail-foot-left{\r\n    flex: 1 1 100%;\r\n  }\n.dsh-market-next__detail-actions{\r\n    width: 100%;\r\n    margin-inline-start: 0;\r\n  }}\n.dsh-market-next-footer-entry{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  width: 100%;\r\n  min-width: 0;\r\n  padding: 7px 10px;\r\n  border: 0;\r\n  border-radius: 8px;\r\n  background: transparent;\r\n  color: var(--dsw-alias-label-secondary);\r\n  font: inherit;\r\n  font-size: 13px;\r\n  line-height: 20px;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\n.dsh-market-next-footer-entry:hover{\r\n  background: var(--dsw-alias-interactive-bg-hover);\r\n  color: var(--dsw-alias-label-primary);\r\n}\n.dsh-market-next-footer-entry:focus-visible{\r\n  outline: 2px solid var(--dsw-alias-state-business-primary);\r\n  outline-offset: 1px;\r\n}\n.dsh-market-next-footer-entry svg{\r\n  flex: none;\r\n}\n.dsh-market-next-footer-entry-label{\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next-footer-entry.is-rail{\r\n  justify-content: center;\r\n  width: 36px;\r\n  height: 36px;\r\n  margin: 0 auto;\r\n  padding: 0;\r\n}\n.dsh-market-next__detail-cmd{\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr);\r\n  align-items: center;\r\n  gap: 4px 12px;\r\n}\n.dsh-market-next__detail-cmd-label{\r\n  margin: 0;\r\n  white-space: nowrap;\r\n}\n.dsh-market-next__detail-cmd-row{\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  min-width: 0;\r\n  padding: 3px 4px 3px 10px;\r\n  border: 1px solid var(--dshm-line);\r\n  border-radius: var(--dshm-r-md);\r\n  background: var(--dshm-surface-2);\r\n}\n.dsh-market-next__detail-cmd-code{\r\n  flex: 1 1 auto;\r\n  min-width: 0;\r\n  overflow-x: auto;\r\n  overflow-y: hidden;\r\n  white-space: pre;\r\n  padding: 3px 0;\r\n  scrollbar-width: none;\r\n  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text);\r\n  user-select: text;\r\n}\n.dsh-market-next__detail-cmd-code::-webkit-scrollbar{\r\n  height: 0;\r\n  width: 0;\r\n}\n.dsh-market-next__detail-cmd-copy{\r\n  flex: none;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 24px;\r\n  height: 24px;\r\n  padding: 0;\r\n  border: 1px solid transparent;\r\n  border-radius: 5px;\r\n  background: transparent;\r\n  color: var(--dshm-text-3);\r\n  font: inherit;\r\n  cursor: pointer;\r\n}\n.dsh-market-next__detail-cmd-copy:hover{\r\n  border-color: var(--dshm-line);\r\n  color: var(--dshm-text);\r\n}\n.dsh-market-next__detail-cmd-copy.is-done{\r\n  border-color: var(--dshm-success);\r\n  color: var(--dshm-success);\r\n}\n.dsh-market-next__detail-cmd-none{\r\n  grid-column: 2;\r\n  margin: 0;\r\n  font-size: 11.5px;\r\n  line-height: 1.6;\r\n  color: var(--dshm-text-3);\r\n}";

    // package.json
    var package_default = {
      name: "dsh-market-next",
      version: "0.2.1",
      license: "MIT",
      author: "xingcha-lab",
      publishConfig: {
        access: "public"
      },
      repository: {
        type: "git",
        url: "git+https://github.com/xingcha-lab/dsh-market-next.git"
      },
      homepage: "https://github.com/xingcha-lab/dsh-market-next#readme",
      bugs: {
        url: "https://github.com/xingcha-lab/dsh-market-next/issues"
      },
      type: "module",
      description: "The DSH plugin market: the dsh.so trusted layer installs, runs and audits every plugin for you — only the safe ones make it on. GitHub and npm rankings then show you what everyone is actually using: not a list that will take anything, but a curated market you feel confident installing from.",
      exports: {
        ".": "./index.js",
        "./client": "./client.js",
        "./constants": "./constants.js",
        "./icon": "./icon.svg",
        "./locale/*.json": "./locale/*.json"
      },
      files: [
        "index.js",
        "client.js",
        "constants.js",
        "constants.d.ts",
        "host/",
        "cordis.patch.yml",
        "icon.svg",
        "assets/",
        "locale/*.json",
        "README.md",
        "README.en.md",
        "README.ja.md"
      ],
      scripts: {
        build: "node scripts/build.mjs",
        check: "node scripts/build.mjs --check-only",
        test: "node scripts/test-client.mjs && node scripts/test-host.mjs",
        validate: "node scripts/validate.mjs",
        "validate:live": "node scripts/validate.mjs --live"
      },
      devDependencies: {
        "@types/react": "^19.2.0",
        "@types/react-dom": "^19.2.0",
        esbuild: "^0.25.10",
        "lucide-react": "^1.73.0",
        react: "^19.2.0",
        "react-dom": "^19.2.0",
        typescript: "^5.9.0"
      },
      peerDependencies: {
        "@deepseek-ai/cordis": "*",
        "@deepseek-ai/dsh": "*",
        "@deepseek-ai/dsh-client-locale": "*",
        "@deepseek-ai/dsh-client-ui-layout": "*",
        "@deepseek-ai/dsh-client-ui-sidebar": "*",
        "@deepseek-ai/dsh-host-webserver": "*"
      },
      peerDependenciesMeta: {
        "@deepseek-ai/cordis": {
          optional: true
        },
        "@deepseek-ai/dsh": {
          optional: true
        },
        "@deepseek-ai/dsh-client-locale": {
          optional: true
        },
        "@deepseek-ai/dsh-client-ui-layout": {
          optional: true
        },
        "@deepseek-ai/dsh-client-ui-sidebar": {
          optional: true
        },
        "@deepseek-ai/dsh-host-webserver": {
          optional: true
        }
      },
      dsh: {
        bundle: {
          patch: "./cordis.patch.yml"
        },
        client: {
          platform: "web",
          immediately: true,
          inject: [
            "@deepseek-ai/dsh-client-locale",
            "@deepseek-ai/dsh-client-ui-layout",
            "@deepseek-ai/dsh-client-ui-sidebar"
          ]
        }
      }
    };

    // constants.js
    var PANEL_ID = "dsh-market-next";
    var API_PREFIX = "/dsh-market-next/api";
    var REPORT_API_PREFIX = API_PREFIX;
    var LANGUAGE_FEEDS = Object.freeze({
      zh: "https://cdn.dsh.so/plugins-index.zh.json",
      en: "https://cdn.dsh.so/plugins-index.en.json"
    });
    var FEED_LANGS = Object.freeze(["zh", "en"]);
    var DETAIL_TTL_MS = 24 * 60 * 60 * 1e3;
    var NOT_FOUND_TTL_MS = 60 * 60 * 1e3;
    var MAX_FEED_BYTES = 96 * 1024 * 1024;
    var MAX_BODY_BYTES = 64 * 1024;
    var MARKET_VERSION = package_default.version;
    var MARKET_PACKAGE = "dsh-market-next";
    var MARKET_REPOSITORY = "https://github.com/xingcha-lab/dsh-market-next";
    var MARKET_WEBSITE = "https://dsh.so";
    var MARKET_FEEDBACK_EMAIL = "hello@dsh.so";
    var MARKET_ISSUES_URL = "https://github.com/xingcha-lab/dsh-market-next/issues/new";
    var DATA_LICENSE_SPDX = "CC-BY-NC-4.0";
    var DATA_LICENSE_NAME = "CC BY-NC 4.0";
    var DATA_LICENSE_URL = "https://creativecommons.org/licenses/by-nc/4.0/";
    var DATA_LICENSE_ATTRIBUTION = "dsh.so — DSH Plugin Registry (https://www.dsh.so)";
    var NPMMIRROR_REGISTRY = "https://registry.npmmirror.com";
    var PUBLISH_URL = "https://www.dsh.so/submit";
    var EDITORIAL_TTL_MS = 6 * 60 * 60 * 1e3;
    var EDITORIAL_RETRY_MS = 10 * 60 * 1e3;
    var EDITORIAL_MAX_BYTES = 4 * 1024 * 1024;
    var EDITORIAL_SNAPSHOT = Object.freeze([
      "modlens",
      "dshgo",
      "dsh-purge-2",
      "dsh-our-free-model-2",
      "dsh-bili-whale"
    ]);

    // src/plugin/version-scope.ts
    function coreVersion(version) {
      if (typeof version !== "string") return "";
      const dash = version.indexOf("-");
      const plus = version.indexOf("+");
      const end = [dash, plus].filter((index) => index >= 0).sort((a, b) => a - b)[0];
      return (end === void 0 ? version : version.slice(0, end)).trim();
    }
    function verificationOutcome(record) {
      if (record === null || record === void 0) return "unknown";
      if (record.verified === true) return "passed";
      if (record.status === "passed") return "passed";
      if (record.status === "failed") return "failed";
      return "unknown";
    }
    function pluginVersionOf(record) {
      const id = record.sourceRecordId;
      if (typeof id !== "string") return null;
      const marker = id.lastIndexOf("@dsh");
      if (marker <= 0) return null;
      const head = id.slice(0, marker);
      const at = head.lastIndexOf("@");
      if (at < 0 || at === head.length - 1) return null;
      return head.slice(at + 1);
    }
    function parseVersion(value) {
      const trimmed = value.trim().replace(/^v/, "");
      const dash = trimmed.indexOf("-");
      const coreText = dash === -1 ? trimmed : trimmed.slice(0, dash);
      const preText = dash === -1 ? "" : trimmed.slice(dash + 1);
      const core = coreText === "" ? [] : coreText.split(".").map((part) => {
        const number = Number(part);
        return Number.isFinite(number) ? number : 0;
      });
      return { core, pre: preText === "" ? [] : preText.split(".") };
    }
    function compareVersions(left, right) {
      const a = parseVersion(left);
      const b = parseVersion(right);
      const width = Math.max(a.core.length, b.core.length);
      for (let index = 0; index < width; index += 1) {
        const x = a.core[index] ?? 0;
        const y = b.core[index] ?? 0;
        if (x !== y) return x < y ? -1 : 1;
      }
      if (a.pre.length === 0 && b.pre.length === 0) return 0;
      if (a.pre.length === 0) return 1;
      if (b.pre.length === 0) return -1;
      const preWidth = Math.max(a.pre.length, b.pre.length);
      for (let index = 0; index < preWidth; index += 1) {
        const x = a.pre[index];
        const y = b.pre[index];
        if (x === void 0) return -1;
        if (y === void 0) return 1;
        if (x === y) continue;
        const nx = Number(x);
        const ny = Number(y);
        const xNumeric = Number.isFinite(nx) && x.trim() !== "";
        const yNumeric = Number.isFinite(ny) && y.trim() !== "";
        if (xNumeric && yNumeric) return nx < ny ? -1 : 1;
        if (xNumeric) return -1;
        if (yNumeric) return 1;
        return x < y ? -1 : 1;
      }
      return 0;
    }
    function newestPass(records) {
      let best = null;
      for (const record of records) {
        if (verificationOutcome(record) !== "passed") continue;
        if (best === null) {
          best = record;
          continue;
        }
        const left = typeof record.version === "string" ? record.version : "";
        const right = typeof best.version === "string" ? best.version : "";
        if (left === "") continue;
        if (right === "") {
          best = record;
          continue;
        }
        const order = compareVersions(left, right);
        if (order > 0 || order === 0 && (record.checkedAt ?? "") > (best.checkedAt ?? "")) best = record;
      }
      return best;
    }
    function scopeOf(records, runtimeVersion) {
      const usable = (records ?? []).filter((record) => verificationOutcome(record) !== "unknown");
      const latestPassed = newestPass(usable);
      const runtime = typeof runtimeVersion === "string" ? runtimeVersion.trim() : "";
      if (usable.length === 0 || runtime === "") {
        return { state: "unknown", current: null, latestPassed, match: null };
      }
      const exact = usable.find((record) => typeof record.version === "string" && record.version.trim() === runtime) ?? null;
      const core = coreVersion(runtime);
      const sameLine = core === "" ? null : usable.find(
        (record) => typeof record.version === "string" && coreVersion(record.version) === core
      ) ?? null;
      const current3 = exact ?? sameLine;
      if (current3 !== null) {
        return {
          state: verificationOutcome(current3) === "passed" ? "current" : "current-failed",
          current: current3,
          latestPassed,
          match: exact === null ? "line" : "exact"
        };
      }
      return { state: latestPassed === null ? "never" : "historical", current: null, latestPassed, match: null };
    }
    function levelNumberOf(level) {
      if (typeof level !== "string") return null;
      const match = /L(\d)/.exec(level);
      return match === null ? null : Number(match[1]);
    }
    function standingOf(indexLevel, records, runtimeVersion) {
      const scope = scopeOf(records, runtimeVersion);
      const usable = (records ?? []).filter((record2) => verificationOutcome(record2) !== "unknown");
      const current3 = scope.current;
      const record = current3 ?? newestFirst(usable)[0] ?? null;
      if (record === null) {
        return { level: indexLevel, passed: null, record: null, basis: "index", indexLevel, scope };
      }
      return {
        level: levelNumberOf(record.level) ?? indexLevel,
        passed: verificationOutcome(record) === "passed",
        record,
        basis: current3 === null ? "latest" : "runtime",
        indexLevel,
        scope
      };
    }
    function newestFirst(records) {
      return [...records].sort((left, right) => {
        const a = typeof left.version === "string" ? left.version : "";
        const b = typeof right.version === "string" ? right.version : "";
        if (a === "" || b === "") return a === "" ? 1 : -1;
        return compareVersions(b, a);
      });
    }

    // src/i18n.ts
    var DEFAULT_LANG = "zh";
    var DICT = {
      // the sidebar entry itself
      panelLabel: { zh: "DSH.SO 插件市场", en: "DSH.SO Plugin Market" },
      sidebarMarket: { zh: "插件市场", en: "Plugin market" },
      // view switching and ordering
      market: { zh: "插件市场", en: "Plugin market" },
      installed: { zh: "已安装", en: "Installed" },
      /**
       * The page title. There is no Skill market planned, so the market names itself instead
       * of presenting a tab strip with one entry.
       */
      marketTitle: { zh: "DSH.SO 插件市场", en: "DSH.SO Plugin Market" },
      /** What the short name leaves out: the two checks every entry passes through. */
      marketSubtitle: { zh: "安全审计与安装验证", en: "security audits and install verification" },
      feedRecommended: { zh: "发现", en: "Discover" },
      feedLeaderboard: { zh: "榜单", en: "Leaderboards" },
      npmTotal: { zh: "npm 累计下载", en: "npm total downloads" },
      npmTotalHint: { zh: "npm 累计下载 {n} 次", en: "{n} npm downloads in total" },
      version: { zh: "版本", en: "Version" },
      features: { zh: "特色信息", en: "Highlights" },
      maintenance: { zh: "维护状态", en: "Maintenance" },
      author: { zh: "作者", en: "Author" },
      close: { zh: "关闭", en: "Close" },
      authorSummary: { zh: "{n} 个插件 · ★ {stars}", en: "{n} plugins · ★ {stars}" },
      authorPageSummary: {
        zh: "{n} 个插件 · 累计 {stars} Star · 覆盖 {domains} 个能力分类",
        en: "{n} plugins · {stars} stars · across {domains} capability areas"
      },
      authorPageBreadcrumb: { zh: "作者页导航", en: "Author page navigation" },
      authorPageAuthor: { zh: "作者", en: "Author" },
      authorPageMetrics: { zh: "作者聚合指标", en: "Author metrics" },
      authorEcoCount: { zh: "个生态条目", en: "ecosystem entries" },
      authorNormalCount: { zh: "个普通插件", en: "regular plugins" },
      authorPluginsLabel: { zh: "插件", en: "Plugins" },
      authorStars: { zh: "累计 Star", en: "Total stars" },
      authorDownloads: { zh: "累计下载", en: "Total downloads" },
      authorL4: { zh: "L4+ 收录", en: "L4+ listed" },
      authorStarsSub: { zh: "GitHub 星标合计", en: "GitHub stars combined" },
      authorDownloadsSub: { zh: "npm 官方 + 镜像", en: "npm official + mirrors" },
      authorL4Sub: { zh: "安装或运行验证等级", en: "install or run verification tier" },
      ecosystemShort: { zh: "生态", en: "eco" },
      normalShort: { zh: "普通", en: "regular" },
      copyLink: { zh: "复制链接", en: "Copy link" },
      backToMarket: { zh: "返回市场", en: "Back to market" },
      authorFilterLabel: { zh: "筛选作者插件", en: "Filter this author's plugins" },
      authorFilterAll: { zh: "全部", en: "All" },
      authorFilterNormal: { zh: "普通插件", en: "Regular plugins" },
      authorFilterEco: { zh: "生态条目", en: "Ecosystem entries" },
      authorEmptyTitle: { zh: "没有符合条件的插件", en: "No plugins match" },
      authorEmptyText: { zh: "清除筛选可查看该作者的全部插件。", en: "Clear the filter to see all of this author's plugins." },
      authorPlugins: { zh: "查看 {name} 的全部插件", en: "See every plugin by {name}" },
      detailPage: { zh: "插件详情", en: "Plugin page" },
      openOnDs: { zh: "在 dsh.so 上打开该插件页", en: "Open this plugin on dsh.so" },
      authorFilterActive: { zh: "作者：{name}", en: "Author: {name}" },
      clearAuthor: { zh: "清除作者筛选", en: "Clear the author filter" },
      /** Sentences quoted from the plugin's own description, not a generated capability list. */
      capabilities: { zh: "它做什么", en: "What it does" },
      securityLevel: { zh: "安全等级", en: "Security level" },
      installCount: { zh: "安装", en: "Installs" },
      compositeScore: { zh: "综合评分", en: "Score" },
      scoreOutOf: { zh: "/ 100", en: "/ 100" },
      compositeScoreHint: { zh: "本站计算：45% 星标 + 35% 累计安装 + 20% 安装验证等级（当前 {n} 分）", en: "Computed here: 45% stars + 35% lifetime installs + 20% verification rung (score {n})" },
      versionsHint: { zh: "该插件的逐 DSH 版本验证记录", en: "Per-DSH-version verification records" },
      versionsUnavailable: { zh: "暂无逐版本验证记录", en: "No per-version records yet" },
      versionsNoVerified: { zh: "暂无验证记录", en: "No verification records yet" },
      dshVersion: { zh: "DSH 版本", en: "DSH version" },
      result: { zh: "结果", en: "Result" },
      pluginVersion: { zh: "插件版本", en: "Plugin version" },
      testedAt: { zh: "测试时间", en: "Tested" },
      yourVersion: { zh: "你的版本", en: "Your version" },
      verifyPassed: { zh: "验证通过", en: "passed" },
      verifyFailed: { zh: "未通过", en: "failed" },
      verifyUnknown: { zh: "未验证", en: "not verified" },
      /** The version-scoped chip: what the record proves about the release you run. */
      scopeCurrent: { zh: "本版通过", en: "passed on your DSH" },
      scopeHistorical: { zh: "历史通过", en: "passed on an older DSH" },
      scopeCurrentFailed: { zh: "本版未通过", en: "failed on your DSH" },
      scopeNever: { zh: "无通过记录", en: "no passing record" },
      scopeUntested: { zh: "本版未测", en: "untested on your DSH" },
      scopeDetailCurrent: { zh: "已在 dsh {version} 实测通过", en: "Run-tested on dsh {version}, the release you are running" },
      scopeDetailLine: {
        zh: "dsh {tested} 实测通过，与本机 dsh {local} 同属 {core} 版本",
        en: "Run-tested on dsh {tested}, on the same {core} release line as your dsh {local}"
      },
      scopeDetailHistorical: {
        zh: "dsh {version} 实测通过（{date}）；本机 dsh {local} 尚无记录",
        en: "Passed on dsh {version} ({date}); no record for your dsh {local}"
      },
      scopeDetailFailed: { zh: "dsh {version} 上实测未通过", en: "Failed its run test on dsh {version}" },
      scopeDetailNever: { zh: "有测试记录，但没有一次通过", en: "Records exist, but none passed" },
      scopeDetailUnscoped: {
        zh: "dsh.so 的实测结论，未标注适用于哪个 dsh 版本",
        en: "dsh.so's run-test result, not scoped to a dsh release here"
      },
      latestTested: { zh: "最新测试版", en: "latest tested" },
      /** How a plugin version was established, and what it means when it was not. */
      versionFact: { zh: "插件版本", en: "Plugin version" },
      versionLatest: { zh: "最新版", en: "latest" },
      versionTested: { zh: "已测 {version}", en: "tested {version}" },
      versionUnknown: { zh: "版本未知", en: "version unknown" },
      versionPinnedHint: { zh: "安装命令固定了 {version}", en: "The install command pins {version}" },
      versionLatestHint: {
        zh: "安装命令没有固定版本，装的是发布方最新版",
        en: "The install command pins no version; it installs the publisher's newest release"
      },
      versionRefHint: { zh: "安装命令指向 {ref}，没有可显示的版本号", en: "The command points at {ref}, which carries no version number" },
      versionTestedHint: {
        zh: "安装命令没有固定版本；dsh.so 最近实测的是 {version}",
        en: "No pinned install command; dsh.so last tested {version}"
      },
      versionInstalledHint: { zh: "本机已安装 {version}", en: "Installed here: {version}" },
      versionUnknownHint: { zh: "索引和详情都没有给出这个插件的版本号", en: "Neither the index nor the document names a version" },
      /*
       * A pass on another release is the normal state right after a DSH upgrade, not a red
       * flag: it must not read as a warning, or the ordinary case scares people off.
       */
      verdictScopeStale: {
        zh: "可安装",
        en: "Installable"
      },
      verdictScopeStaleNote: {
        zh: "dsh.so 在 dsh {version}（{date}）实测通过；本机 dsh {local} 还没有单独的实测记录，安装前会先检查兼容性。",
        en: "Run-tested on dsh {version} ({date}); your dsh {local} has no test of its own yet — compatibility is checked before install."
      },
      /** The rung cell when the newest record disagrees with the index. */
      levelFailed: { zh: "未通过", en: "failed" },
      levelStaleHint: {
        zh: "索引标注 {index}；最新记录为 {level} · {result}（dsh {version}，{date}）",
        en: "The index says {index}; the newest record is {level} · {result} (dsh {version}, {date})"
      },
      verdictLatestFailed: { zh: "最新验证未通过，请谨慎安装", en: "The newest verification failed; install with caution" },
      verdictLatestFailedNote: {
        zh: "dsh {version} 上的 {level} 实测未通过（{date}）；索引仍标 {index}，这里以最新记录为准。",
        en: "The {level} run on dsh {version} did not pass ({date}); the index still says {index}, and the newest record wins here."
      },
      verdictScopeFailed: {
        zh: "本版运行测试未通过，请谨慎安装",
        en: "Failed its run test on your DSH; install with caution"
      },
      verdictScopeFailedNote: {
        zh: "dsh.so 在 dsh {version} 上的实测未通过，这个版本上运行可能出错。",
        en: "The run test on dsh {version} did not pass, so it may misbehave on this release."
      },
      securityVerdict: { zh: "安全结论", en: "Security verdict" },
      verdictSafe: { zh: "可放心安装", en: "Safe to install" },
      /*
       * L4 means "it installed in the sandbox"; the run was never done. "运行测试未通过"
       * claimed a failure that did not happen.
       */
      verdictRunUnverified: {
        zh: "可安装，运行未验证",
        en: "Installable; the run is untested"
      },
      verdictVerificationFailed: {
        zh: "安装验证未通过，请谨慎安装",
        en: "Install verification failed; install with caution"
      },
      verdictPreinstallNote: {
        zh: "安装前会检查包与 DSH 兼容性；失败会回滚本次 profile 变更。",
        en: "Preflight checks the package and DSH compatibility; a failed install rolls back the profile change."
      },
      verdictEcosystemPlugin: {
        zh: "生态插件，官方管理器不可安装",
        en: "Ecosystem plugin; the official manager cannot install it"
      },
      verdictEcosystemApp: {
        zh: "生态应用，不通过插件方式安装",
        en: "Ecosystem app; not installed as a plugin"
      },
      verdictAvoid: { zh: "不建议安装", en: "Not recommended" },
      verdictCautionInstall: { zh: "建议谨慎安装", en: "Install with care" },
      verdictRiskUnknown: { zh: "安全等级待定", en: "Security level pending" },
      verdictRepoGone: { zh: "仓库已删除", en: "Repository deleted" },
      timesUnit: { zh: "次", en: "" },
      securityCheck: { zh: "安全检查", en: "Security" },
      updatedAgo: { zh: "{when}有更新", en: "Updated {when}" },
      updatedOn: { zh: "更新于 {date}", en: "Updated {date}" },
      viewOnDs: { zh: "DSH.SO 查看插件详情", en: "View plugin on DSH.SO" },
      scannedAgo: { zh: "{when}扫描", en: "Scanned {when}" },
      criticalFindings: { zh: "{n} 个严重问题", en: "{n} critical findings" },
      today: { zh: "今天", en: "today" },
      yesterday: { zh: "昨天", en: "yesterday" },
      daysAgo: { zh: "{n} 天前", en: "{n} days ago" },
      monthsAgo: { zh: "{n} 个月前", en: "{n} months ago" },
      yearsAgo: { zh: "{n} 年前", en: "{n} years ago" },
      dshEngines: { zh: "兼容 DSH 版本", en: "DSH compatibility" },
      openSourceLicense: { zh: "开源许可", en: "License" },
      rankMetrics: { zh: "榜单指标", en: "Leaderboard standing" },
      share: { zh: "分享", en: "Share" },
      /** The share import flow: the paste dialog, the difference sheet and the card sheet. */
      shareImportTitle: { zh: "导入分享", en: "Import a share" },
      shareImportLead: { zh: "粘贴分享码、分享链接，或一段 `dsh plugin add` 命令。", en: "Paste a share code, a share link, or a `dsh plugin add` block." },
      shareImportPlaceholder: { zh: "例如 8FK2QX9M，或 https://www.dsh.so/s/…", en: "For example 8FK2QX9M, or https://www.dsh.so/s/…" },
      shareImportAction: { zh: "导入", en: "Import" },
      shareImportPaste: { zh: "从剪贴板粘贴", en: "Paste from clipboard" },
      shareImportHint: { zh: "只读取这一处输入，不会自动安装。", en: "Nothing installs until you confirm in the list." },
      shareImportInvalid: { zh: "没认出这段内容：分享码、分享链接或安装命令都行。", en: "That is not a share code, link or install block." },
      shareItemsGone: { zh: "这份分享已不存在，或作者撤回了它。", en: "This share is gone, or its author withdrew it." },
      shareOpenLink: { zh: "在浏览器打开", en: "Open in the browser" },
      shareClipboardTitle: { zh: "剪贴板里有一份分享", en: "The clipboard holds a share" },
      shareClipboardLead: { zh: "打开它之前先看一眼：这份分享列出了什么。", en: "Take a look before it opens: what the share lists." },
      shareClipboardConfirm: { zh: "打开这份分享", en: "Open this share" },
      shareClipboardReadFailed: { zh: "读不到剪贴板，请手动粘贴。", en: "Could not read the clipboard; paste it manually." },
      shareDiffTitle: { zh: "{label}", en: "{label}" },
      shareDiffTitlePlain: { zh: "这份分享的 {n} 个插件", en: "{n} plugins in this share" },
      shareDiffLead: { zh: "冻结于 {when} · 先看差异，再决定装什么。", en: "Frozen {when} · read the difference before installing." },
      shareDiffLeadBlock: { zh: "来自一段安装命令 · 先看差异，再决定装什么。", en: "From an install block · read the difference before installing." },
      shareDiffLoading: { zh: "正在解析这份分享…", en: "Resolving this share…" },
      shareDiffFailed: { zh: "这份分享读不出来。", en: "This share could not be read." },
      shareDiffEmpty: { zh: "这份分享里没有插件。", en: "This share lists no plugins." },
      shareDiffDifferent: { zh: "版本不同", en: "Other version" },
      shareDiffMissing: { zh: "本机没有", en: "Not installed" },
      shareDiffSame: { zh: "已一致", en: "Already matches" },
      shareDiffExtra: { zh: "本机另有", en: "Also installed here" },
      shareDiffResult: { zh: "装好 {ok} 个，失败 {failed} 个。", en: "{ok} installed, {failed} failed." },
      shareDiffFailures: { zh: "失败：{names}；另有 {rest} 个。", en: "Failed: {names}; {rest} more." },
      shareInstallAll: { zh: "全部装成这一套（{n}）", en: "Install all {n}" },
      shareInstallMissing: { zh: "只补缺的（{n}）", en: "Install the missing {n}" },
      shareCardTitle: { zh: "分享卡片", en: "Share card" },
      shareCardOpen: { zh: "打开分享卡", en: "Open the share card" },
      shareCardBusy: { zh: "正在生成卡片…", en: "Drawing the card…" },
      shareCardFailed: { zh: "卡片没画出来。", en: "The card did not render." },
      shareCardDownload: { zh: "保存这张卡片", en: "Save this card" },
      shareCardDownloadAll: { zh: "保存全部", en: "Save all pages" },
      shareCardLongPress: { zh: "长按图片保存到相册。", en: "Long-press the image to save it." },
      shareCardPrev: { zh: "上一页", en: "Previous page" },
      shareCardNext: { zh: "下一页", en: "Next page" },
      shareCardQrLabel: { zh: "安装码", en: "Install code" },
      shareCardQrNone: { zh: "不带二维码", en: "Without QR" },
      shareCardQrWith: { zh: "带二维码", en: "With QR" },
      copied: { zh: "已复制", en: "Copied" },
      /** The npm board is computed from the catalogue, not curated — the line says so. */
      npmBoardHint: { zh: "累计下载 Top 200 · 本地索引计算", en: "Top 200 by lifetime downloads, computed from the local catalogue" },
      rankFeedHint: { zh: "精选榜单 · 人工收录", en: "Curated boards" },
      rankBoard: { zh: "榜单分类", en: "Leaderboard" },
      addPlugin: { zh: "添加插件", en: "Add plugin" },
      addFromMarket: { zh: "从插件市场添加", en: "Add from the plugin market" },
      addFromMarketHint: {
        zh: "浏览 dsh.so 上的插件，按分类筛选后一键安装",
        en: "Browse dsh.so plugins, filter by domain, install in one click"
      },
      installedButton: { zh: "已安装", en: "Installed" },
      installedHint: { zh: "管理已安装的插件", en: "Manage the installed plugins" },
      addPluginHint: { zh: "输入包名或仓库地址安装插件", en: "Install a plugin by package name or repository" },
      addPluginTitle: { zh: "添加插件", en: "Add a plugin" },
      addPluginGuide: { zh: "插件安装引导和示例", en: "Install guide and examples" },
      registryHostShort: { zh: "跟随宿主", en: "Host default" },
      addGuidePackage: { zh: "— npm 包名", en: "— npm package name" },
      addGuideVersion: { zh: "— 指定版本", en: "— a pinned version" },
      addGuideGitHub: { zh: "— GitHub 仓库", en: "— a GitHub repository" },
      addGuideLocal: { zh: "— 本地目录（link: 亦可）", en: "— a local directory (link: works too)" },
      addGuideBuilds: { zh: "安装时若包内声明了构建脚本，DSH 会先停下来让你确认。", en: "If the package declares install scripts, DSH stops for your approval first." },
      addPluginWarning: { zh: "⚠ 请确认插件来源可信。插件在本机以你的权限运行，来源不明的插件可能损坏 DeepSeek Harness，或读取和泄露你的数据。", en: "⚠ Only install plugins you trust. They run with your permissions on this machine, so an unknown plugin can damage DeepSeek Harness or read your data." },
      addPluginBody: {
        zh: "输入插件的包名、GitHub 仓库地址或本地目录路径。",
        en: "Enter a package name, a GitHub repository, or a local directory path."
      },
      addPluginPlaceholder: { zh: "例如 dsh-plugin-whale-pet", en: "For example dsh-plugin-whale-pet" },
      addPluginEmpty: { zh: "请输入包名或仓库地址。", en: "Enter a package name or repository." },
      addPluginInvalid: {
        zh: "这个地址看起来不像合法的包名或仓库地址。",
        en: "That does not look like a package name or repository address."
      },
      backToTop: { zh: "回到顶部", en: "Back to top" },
      bestMatch: { zh: "最佳匹配", en: "Best match" },
      mostStars: { zh: "Star 最多", en: "Most stars" },
      quality: { zh: "质量优先", en: "Quality" },
      sortBy: { zh: "排序方式", en: "Sort by" },
      popular: { zh: "最热门", en: "Popular" },
      az: { zh: "名称 A–Z", en: "A–Z" },
      verified: { zh: "验证最高", en: "Verified" },
      // toolbar
      searchPlaceholder: { zh: "搜索插件、作者、标签…", en: "Search plugins, authors, topics…" },
      filters: { zh: "筛选", en: "Filters" },
      all: { zh: "全部", en: "All" },
      /** Shown while the shipped selection is in force, so the narrowing is not invisible. */
      defaultFilterHint: { zh: "默认：仅 L5 运行通过", en: "Default: L5 run-tested only" },
      pluginCount: { zh: "{n} 个插件", en: "{n} plugins" },
      /**
       * The plugin markets, kept out of the directory grid.
       *
       * A market lists this same catalogue, so it would sit on top of the plugins it lists;
       * the link and its explanation are the whole control, and a search or a filter brings
       * them back on its own.
       */
      indexOf: { zh: "索引日期 {date}", en: "Index of {date}" },
      noDataYet: { zh: "暂无数据", en: "No data yet" },
      stale: { zh: "已过期", en: "stale" },
      refreshIndex: { zh: "重新校验索引", en: "Revalidate the cached index" },
      refreshData: { zh: "更新数据", en: "Update data" },
      dataUpdatedAt: { zh: "更新于 {time}", en: "Updated {time}" },
      refreshing: { zh: "刷新中…", en: "Refreshing…" },
      refreshList: { zh: "重新读取已安装列表", en: "Reload the installed list" },
      // facet groups
      /** The ladder measures installability; naming it "verification" read as a trust score. */
      verification: { zh: "安装验证等级", en: "Install verification" },
      risk: { zh: "风险等级", en: "Risk" },
      riskLow: { zh: "低风险", en: "Low" },
      riskMedium: { zh: "中风险", en: "Medium" },
      riskHigh: { zh: "高风险", en: "High" },
      riskCritical: { zh: "严重风险", en: "Critical" },
      riskPending: { zh: "待扫描", en: "Pending scan" },
      riskPendingHint: {
        zh: "dsh.so 尚未完成该插件的安全扫描",
        en: "dsh.so has not finished scanning this plugin yet"
      },
      kind: { zh: "类型", en: "Kind" },
      installableOnly: { zh: "仅看可安装", en: "Installable only" },
      resetFilters: { zh: "重置筛选", en: "Reset filters" },
      // list states
      loading: { zh: "加载中…", en: "Loading…" },
      showMore: { zh: "显示更多", en: "Show more" },
      noMatch: { zh: "没有匹配的插件。", en: "No plugin matches these filters." },
      searchInstalled: { zh: "搜索已安装", en: "Search installed" },
      rowsLabel: { zh: "挂载模块", en: "Modules" },
      overridesLabel: { zh: "覆盖行", en: "Overrides" },
      officialBadge: { zh: "官方", en: "Official" },
      managedElsewhere: { zh: "由配置管理，不能在这里切换", en: "Managed by configuration" },
      expand: { zh: "展开", en: "Expand" },
      collapse: { zh: "收起", en: "Collapse" },
      notCached: { zh: "索引尚未缓存，点刷新下载。", en: "The index is not cached yet. Refresh to download it." },
      indexReadFailed: { zh: "读取索引失败：{msg}", en: "Could not read the index: {msg}" },
      apiUnreachable: { zh: "无法连接宿主 API：{msg}", en: "The Host API is unreachable: {msg}" },
      retry: { zh: "重试", en: "Retry" },
      mostStarred: { zh: "星标最多", en: "Most starred" },
      mostStarredHint: { zh: "按星标排序的首页精选", en: "Top of the index by stars" },
      featuredTitle: { zh: "精选插件", en: "Featured" },
      featuredRefresh: { zh: "换一批", en: "Another batch" },
      featuredRefreshHint: {
        zh: "从同一分类里换一组精选插件",
        en: "Draw another set from the same category"
      },
      // cards
      noDescription: { zh: "暂无描述", en: "No description provided." },
      starsLabel: { zh: "{n} 星标", en: "{n} stars" },
      /** The leaderboard's `downloads` field is weekly; the cumulative figure arrives as a bucket label. */
      totalDownloadsLabel: { zh: "npm 累计下载 {n} 次", en: "{n} npm downloads in total" },
      /** Tooltip for the npm-total board, whose value is a published bucket, not a number. */
      cumulativeLabel: { zh: "累计下载区间（来源：dsh.so 榜单）", en: "Cumulative downloads bucket (from the dsh.so leaderboard)" },
      downloadsLabel: { zh: "npm 周下载 {n} 次", en: "{n} npm downloads this week" },
      installedBadge: { zh: "已安装", en: "Installed" },
      builtInBadge: { zh: "内置", en: "Built in" },
      localLink: { zh: "本地链接", en: "Local link" },
      unmanaged: { zh: "不受管理", en: "Unmanaged" },
      // installed view
      installedUnavailable: { zh: "已安装列表暂时不可用", en: "The installed list is unavailable" },
      readingBundles: { zh: "正在读取已安装插件…", en: "Reading installed bundles…" },
      noBundles: { zh: "当前 profile 没有已安装的插件。", en: "No bundles are installed in this profile." },
      bundlesReadFailed: { zh: "无法读取已安装插件：{msg}", en: "Could not read installed bundles: {msg}" },
      details: { zh: "详情", en: "Details" },
      uninstall: { zh: "卸载", en: "Uninstall" },
      enabled: { zh: "已启用", en: "Enabled" },
      disabled: { zh: "已停用", en: "Disabled" },
      // toasts and failures
      installAction: { zh: "安装 {name}", en: "Install {name}" },
      uninstallAction: { zh: "卸载 {name}", en: "Uninstall {name}" },
      enableAction: { zh: "启用 {name}", en: "Enable {name}" },
      disableAction: { zh: "停用 {name}", en: "Disable {name}" },
      installFailed: { zh: "安装失败：{msg}", en: "Install failed: {msg}" },
      uninstallFailed: { zh: "卸载失败：{msg}", en: "Uninstall failed: {msg}" },
      changeFailed: { zh: "变更失败：{msg}", en: "Change failed: {msg}" },
      cannotUninstallSelf: {
        zh: "市场无法卸载自身，请到「设置 → 插件」操作。",
        en: "The market cannot uninstall itself. Use Settings → Plugins instead."
      },
      cannotDisableSelf: {
        zh: "停用市场会让这个面板消失，请到「设置 → 插件」操作。",
        en: "Disabling the market would remove this panel. Use Settings → Plugins instead."
      },
      notInIndex: {
        zh: "{name} 不在索引中，没有对应的市场页面。",
        en: "{name} is not in the index, so it has no market page."
      },
      indexRefreshed: { zh: "索引已刷新（{note}）· {count} 个插件", en: "Index refreshed ({note}) · {count} plugins" },
      noteCurrent: { zh: "已是最新", en: "already current" },
      noteDelta: { zh: "已应用增量", en: "delta applied" },
      noteFull: { zh: "已下载全量", en: "full feed downloaded" },
      dismiss: { zh: "关闭", en: "Dismiss" },
      // detail
      back: { zh: "← 返回", en: "← Back" },
      stars: { zh: "星标", en: "Stars" },
      category: { zh: "分类", en: "Category" },
      domain: { zh: "分类", en: "Domain" },
      topics: { zh: "标签", en: "Topics" },
      securityStatus: { zh: "安全状态", en: "Security scan" },
      noInstallCommand: { zh: "无安装命令（生态应用）", en: "No install command (ecosystem app)" },
      installCommand: { zh: "安装命令", en: "Install command" },
      installCommandHint: {
        zh: "终端里直接运行；与下面的安装按钮是同一份 spec。",
        en: "Run it in a terminal; it is the same spec the Install button uses."
      },
      copyCommand: { zh: "复制命令", en: "Copy command" },
      sourceRepo: { zh: "源码仓库", en: "Source" },
      downloadPage: { zh: "下载页面", en: "Download" },
      install: { zh: "安装", en: "Install" },
      installing: { zh: "安装中…", en: "Installing…" },
      notInstalled: { zh: "未安装", en: "Not installed" },
      uninstalling: { zh: "卸载中…", en: "Removing…" },
      installStatus: { zh: "安装状态", en: "Installation" },
      confirmUninstall: { zh: "确认卸载", en: "Confirm removal" },
      installLog: { zh: "安装日志", en: "Install log" },
      installProgressTitle: { zh: "正在安装…", en: "Installing…" },
      installProgressDone: { zh: "安装完成", en: "Installed" },
      installProgressFailed: { zh: "安装失败", en: "Installation failed" },
      probePassed: { zh: "安装后检查通过", en: "Post-install check passed" },
      probeUnavailable: {
        zh: "无法完成安装后检查；请以插件列表为准。",
        en: "The post-install check could not complete; use the plugin list as the authority."
      },
      probePackageMissing: {
        zh: "安装后检查失败：profile 中找不到该包。",
        en: "Post-install check failed: the package is missing from the profile."
      },
      probeManifestMissing: {
        zh: "安装后检查失败：包清单缺失或损坏。",
        en: "Post-install check failed: the package manifest is missing or invalid."
      },
      probePatchMissing: {
        zh: "安装后检查失败：bundle patch 缺失（{patches}）。",
        en: "Post-install check failed: bundle patches are missing ({patches})."
      },
      probeBundleMissing: {
        zh: "安装后检查失败：包已安装，但未出现在插件列表。",
        en: "Post-install check failed: the package is installed but not listed as a bundle."
      },
      probeBundleError: {
        zh: "安装后检查失败：插件加载报错（{msg}）。",
        en: "Post-install check failed: the plugin reported an error ({msg})."
      },
      probeDisabled: {
        zh: "安装后检查：插件已安装但未启用。",
        en: "Post-install check: the plugin is installed but not enabled."
      },
      probeIndirect: {
        zh: "安装后检查：包在 node_modules 中，但不在 profile 的直接依赖里。",
        en: "Post-install check: the package is in node_modules but not a direct profile dependency."
      },
      probeMainMissing: {
        zh: "安装后检查：包的入口文件缺失。",
        en: "Post-install check: the package entry file is missing."
      },
      probeBinMissing: {
        zh: "安装后检查：命令入口缺失（{bins}）。",
        en: "Post-install check: command entries are missing ({bins})."
      },
      installProgressCancelled: { zh: "已取消安装", en: "Installation cancelled" },
      installCancelTooLate: { zh: "安装已进入收尾阶段，无法取消", en: "The installation is already finishing and cannot be cancelled" },
      installCancelling: { zh: "正在停止…", en: "Stopping…" },
      cancelInstall: { zh: "取消安装", en: "Cancel installation" },
      installDetailsShow: { zh: "查看安装详情", en: "Show installation details" },
      installDetailsHide: { zh: "收起安装详情", en: "Hide installation details" },
      installDetailsNoOutput: { zh: "本次安装没有收到终端输出。", en: "This installation produced no terminal output." },
      installVersion: { zh: "版本 {version}", en: "Version {version}" },
      installLogLive: { zh: "进行中…", en: "Running…" },
      installLogDone: { zh: "已完成", en: "Finished" },
      installSettings: { zh: "安装设置", en: "Install settings" },
      settingsTitle: { zh: "设置", en: "Settings" },
      settingsSubtitle: { zh: "下载与关于", en: "Downloads & about" },
      settingsTabs: { zh: "设置分类", en: "Settings sections" },
      settingsTabNetwork: { zh: "下载与网络", en: "Downloads & network" },
      settingsTabAbout: { zh: "关于", en: "About" },
      /** The one-word marker beside a summary; the tooltip carries the explanation. */
      aiSummaryTag: { zh: "AI", en: "AI" },
      aiSummaryHint: {
        zh: "AI 生成的摘要，不是作者原文",
        en: "AI-written summary, not the author's own words"
      },
      /** The label that introduces the author's own text under a summary. */
      authorOriginal: { zh: "作者原文", en: "Author's original" },
      aboutDescription: {
        zh: 'DSH 插件市场：dsh.so 可信层先帮你把插件装一遍、跑一遍、查一遍，确认安全才上架；再用 GitHub / npm 榜单告诉你大家都在用什么——不是"啥都敢上"的插件列表，而是"看完就敢装"的精选市场。',
        en: "The DSH plugin market: the dsh.so trusted layer installs, runs and audits every plugin for you — only the safe ones make it on. GitHub and npm rankings then show you what everyone is actually using: not a list that will take anything, but a curated market you feel confident installing from."
      },
      /** The GitHub star ask in the top bar; short label, the title carries the reason. */
      starLabel: { zh: "点个 Star", en: "Star us" },
      starTitle: {
        zh: "在 GitHub 上给 dsh-market-next 点个 Star —— 星标越多，越多人能找到这个市场",
        en: "Star dsh-market-next on GitHub — more stars help more people find this market"
      },
      /**
       * The brand and the installed package are two different names; this line is where the
       * reader learns that "DSH.SO 插件市场" is the shopfront and dsh-market-next is the parcel.
       */
      aboutShipsAs: {
        zh: "「DSH.SO 插件市场」是这个插件的品牌名；真正装进 DSH 的包是 dsh-market-next，源码在 GitHub 开源。",
        en: '"DSH.SO Plugin Market" is the brand this plugin ships under; the package that actually lands in DSH is dsh-market-next, with its source open on GitHub.'
      },
      aboutVersion: { zh: "版本", en: "Version" },
      aboutPackage: { zh: "包名", en: "Package" },
      aboutWebsite: { zh: "dsh.so 官网", en: "dsh.so website" },
      aboutRepository: { zh: "GitHub 仓库", en: "GitHub repository" },
      /**
       * The feedback block on the About tab. The two routes are deliberately framed by what
       * each is good at rather than by channel tribalism: email for a private question, the
       * issue tracker for anything worth answering in public.
       */
      aboutFeedbackTitle: { zh: "反馈与支持", en: "Feedback & support" },
      aboutFeedbackDesc: {
        zh: "遇到 Bug、有想法或想提需求，都欢迎直接找我们：邮件适合私下问的问题，GitHub Issue 适合可以公开讨论的。",
        en: "Bugs, ideas and feature requests all reach us: email suits a private question, a GitHub issue suits anything worth discussing in public."
      },
      aboutFeedbackEmail: { zh: "发邮件给 hello@dsh.so", en: "Email hello@dsh.so" },
      aboutFeedbackIssue: { zh: "在 GitHub 提交 Issue", en: "Open a GitHub issue" },
      /** Prefilled mail subject, so a reader's client opens an identifiable thread. */
      aboutFeedbackMailSubject: { zh: "DSH.SO 插件市场反馈", en: "DSH.SO Plugin Market feedback" },
      aboutDataNote: {
        zh: "插件数据来自 dsh.so — DSH Plugin Registry，按 CC BY-NC 4.0 授权（2026-12-06 起），需署名并保留新鲜度标记；商业用途需事先书面许可，组织内部评估免费。索引缓存在本机 profile，不对外提供索引端点。",
        en: "Plugin data comes from dsh.so — DSH Plugin Registry under CC BY-NC 4.0 (since 2026-12-06): attribution and freshness markers required, commercial use by written permission only, internal evaluation free. The index is cached locally and never re-served."
      },
      settingsIntro: {
        zh: "默认都已开启：npm 安装走镜像，GitHub 安装走加速通道。插件版本与校验值保持原样，仅替换下载链路；不需要时可在下面关闭。",
        en: "Both are on by default: npm installs use a mirror, GitHub installs use acceleration channels. Versions and checksums stay the same; only the download route changes. Either can be turned off below."
      },
      settingsNote: {
        zh: "npm 安装走镜像 tarball，GitHub 安装走代理转发；解压、构建与依赖校验仍在本机完成。",
        en: "npm installs fetch the tarball from the mirror; GitHub installs are forwarded through the proxy. Unpacking, building and dependency checks still happen locally."
      },
      npmInstallMethod: { zh: "npm 安装方式", en: "npm install method" },
      npmInstallDesc: {
        zh: "适用于从 npm registry 分发的插件，替换 registry 下载地址。",
        en: "For plugins published to an npm registry; replaces the registry download host."
      },
      githubInstallMethod: { zh: "GitHub 安装方式", en: "GitHub install method" },
      githubInstallDesc: {
        zh: "适用于从仓库或 Release 直接安装的插件，替换 clone 与下载地址。",
        en: "For plugins installed from a repository or Release; replaces the clone and download host."
      },
      mirrorSource: { zh: "镜像源", en: "Mirror" },
      proxyAddress: { zh: "加速地址", en: "Proxy URL" },
      installAccelNpm: { zh: "npm 安装加速", en: "npm acceleration" },
      installAccelGithub: { zh: "GitHub 安装加速", en: "GitHub acceleration" },
      installAccelAuto: {
        zh: "GitHub 加速已启用：将依次尝试多个通道，无需手动选择。",
        en: "GitHub acceleration is on: channels are tried in order, with no manual choice."
      },
      installAccelOff: {
        zh: "GitHub 加速未启用；可在安装设置中打开。",
        en: "GitHub acceleration is off; enable it in install settings."
      },
      githubAccelAutoHint: {
        zh: "启用后会自动依次尝试 ghproxy、gh-proxy、ghfast，无需手动指定代理地址；都不可用时回退到 GitHub 直连。",
        en: "When on, ghproxy, gh-proxy, and ghfast are tried in order with no manual proxy; direct GitHub is the final fallback."
      },
      installAccelHint: {
        zh: "默认使用「设置 · 下载与网络」中的配置，只影响本次安装。",
        en: "Defaults to Settings · Downloads & network; applies to this install only."
      },
      directConnection: { zh: "直连", en: "Direct" },
      currentSetting: { zh: "当前设置（{url}）", en: "Current setting ({url})" },
      npmMirrorTencent: { zh: "腾讯云", en: "Tencent Cloud" },
      testConnection: { zh: "测试连接", en: "Test connection" },
      testing: { zh: "测试中…", en: "Testing…" },
      testIdle: { zh: "未测试", en: "Not tested" },
      testOk: { zh: "连接正常 · {ms}ms", en: "Reachable · {ms}ms" },
      testFail: { zh: "无法连接", en: "Unreachable" },
      testNoTarget: { zh: "未启用加速", en: "Acceleration is off" },
      saveHint: { zh: "仅保存到当前浏览器", en: "Saved in this browser only" },
      installSettingsHint: { zh: "影响下一次安装如何访问网络。", en: "How the next install reaches the network." },
      installRegistry: { zh: "npm 安装源", en: "npm registry" },
      registryHost: { zh: "跟随宿主配置", en: "Use the Host configuration" },
      registryMirror: { zh: "国内镜像（npmmirror）", en: "npmmirror" },
      registryCustom: { zh: "自定义地址", en: "Custom URL" },
      installAcceleration: { zh: "安装加速", en: "Acceleration" },
      preferNpm: { zh: "有 npm 包时优先用 npm 安装", en: "Prefer the npm package when one exists" },
      preferNpmHint: { zh: "用 jsDelivr 读取仓库清单，确认是同一个包才改走 npm", en: "jsDelivr reads the repository manifest; the npm package must point at the same repository" },
      jsdelivrCaveat: { zh: "说明：jsDelivr 只能读取仓库文件，不能代替 git 安装。没有对应 npm 包的插件仍按 GitHub 地址安装。", en: "Note: jsDelivr serves files, not installs. A plugin without an npm package still installs from its GitHub address." },
      save: { zh: "保存", en: "Save" },
      settingsSaved: { zh: "安装设置已保存", en: "Install settings saved" },
      resolvingSource: { zh: "正在解析安装源…", en: "Resolving the install source…" },
      installedViaProxy: { zh: "通过 GitHub 代理安装", en: "Installed via a GitHub proxy" },
      installedViaNpm: { zh: "通过 npm 安装", en: "Installed via npm" },
      githubProxy: { zh: "GitHub 加速代理", en: "GitHub proxy" },
      githubProxyHint: { zh: "填一个代理前缀；GitHub 装不了的插件会改走它的压缩包", en: "Proxy prefix; plugins that cannot clone from GitHub install from its archive instead" },
      githubProxyExample: { zh: "例：https://ghproxy.net/  →  https://ghproxy.net/https://github.com/…/archive/HEAD.tar.gz", en: "e.g. https://ghproxy.net/ → https://ghproxy.net/https://github.com/…/archive/HEAD.tar.gz" },
      githubProxyNone: { zh: "不使用代理", en: "No proxy" },
      /**
       * The cloud service address override under Settings · Downloads & network.
       *
       * The sheet collects the raw value and reports what the shared normalizer said
       * about it, so the six rejection reasons are part of the field's own copy: the
       * text names the class of problem and never echoes the URL (it may carry a
       * token) or the credentials it rejected.
       */
      tabsLabel: { zh: "插件视图", en: "Plugin views" },
      communityBundles: { zh: "社区插件", en: "Community plugins" },
      officialBundles: { zh: "官方插件", en: "Official plugins" },
      running: { zh: "运行中", en: "Running" },
      componentsCount: { zh: "{n} 个组件", en: "{n} components" },
      overridesCount: { zh: "{n} 条覆盖", en: "{n} overrides" },
      installedSummary: { zh: "{n} 个已安装包 · {o} 条配置覆盖", en: "{n} installed packages · {o} config overrides" },
      plainDependencies: { zh: "普通依赖", en: "Plain dependencies" },
      plainDependencyBadge: { zh: "普通依赖", en: "Plain dependency" },
      plainDependencyNote: {
        zh: "profile 中已有的普通依赖，不挂载插件能力",
        en: "A plain dependency already in the profile; mounts no plugin capability"
      },
      installedTabEmptyDisabled: { zh: "没有已停用的插件。", en: "No disabled plugins." },
      installedEmptyTitle: { zh: "还没有装任何插件", en: "Nothing is installed yet" },
      installedEmptyHint: { zh: "去市场挑一个，装好后会出现在这里。", en: "Pick one from the market; it will appear here." },
      browseMarket: { zh: "去市场看看", en: "Browse the market" },
      sourceLocal: { zh: "本地目录", en: "Local directory" },
      sourceBuiltIn: { zh: "DSH 内置", en: "Built into DSH" },
      sourceGit: { zh: "GitHub", en: "GitHub" },
      sourceRegistry: { zh: "npm 源", en: "npm registry" },
      installQueueRunning: { zh: "安装中", en: "Installing" },
      installQueueDone: { zh: "已完成", en: "Done" },
      installQueueFailed: { zh: "安装失败", en: "Failed" },
      installQueueHint: { zh: "安装任务", en: "Install tasks" },
      installQueueHead: { zh: "安装任务", en: "Install tasks" },
      queueView: { zh: "查看", en: "View" },
      runRunning: { zh: "进行中", en: "Running" },
      runDone: { zh: "已完成", en: "Done" },
      runFailed: { zh: "失败", en: "Failed" },
      runCancelled: { zh: "已取消", en: "Cancelled" },
      installTickerRunning: { zh: "正在安装 {name}（{n}）", en: "Installing {name} ({n})" },
      installTickerDone: { zh: "安装完成 · {name}", en: "Installed · {name}" },
      installTickerFailed: { zh: "安装失败 · {name}", en: "Install failed · {name}" },
      installTickerCancelled: { zh: "已取消 · {name}", en: "Cancelled · {name}" },
      installLogNone: { zh: "暂无日志", en: "No log yet" },
      installLogEmpty: { zh: "本次会话还没有安装记录。安装、卸载后日志会显示在这里，可一键复制给 AI 分析。", en: "Nothing has run in this session yet. Install or remove something and its log appears here, ready to copy for a model." },
      copyLog: { zh: "复制日志", en: "Copy log" },
      managedByConfig: { zh: "由配置管理，不能在这里更改", en: "Managed by configuration" },
      notInstallable: { zh: "这个插件没有可用的安装方式", en: "This plugin has no install method" },
      enable: { zh: "启用", en: "Enable" },
      disable: { zh: "停用", en: "Disable" },
      movedTo: { zh: "项目已迁至", en: "The project moved to" },
      repoGone: { zh: "源码仓库已不可用，安装可能失败。", en: "The source repository is no longer available, so installation may fail." },
      repoStillWorks: {
        zh: "该项目已迁移或合并到新位置，插件本身仍可使用。",
        en: "This project moved or merged; the plugin itself still works."
      },
      riskUnknown: { zh: "尚未扫描", en: "Not scanned yet" },
      installedVersion: { zh: "已安装 {v}", en: "Installed {v}" },
      detailFailed: { zh: "无法读取 dsh.so 记录：{msg}", en: "Could not read the dsh.so record: {msg}" },
      installVerification: { zh: "安装验证", en: "Install verification" },
      installLevel: { zh: "安装级别", en: "Install level" },
      githubStar: { zh: "GitHub Star", en: "GitHub stars" },
      licenseUnknown: { zh: "许可证未知", en: "License unknown" },
      dataFromShort: { zh: "数据来源", en: "Data from" },
      versionsHead: { zh: "dsh {version} 验证记录", en: "Verification for dsh {version}" },
      versionCurrent: { zh: "当前", en: "Current" },
      versionOlder: { zh: "旧版", en: "Older" },
      notScanned: { zh: "尚未扫描", en: "Not scanned yet" },
      recordRead: { zh: "记录读取时间", en: "Record read" },
      level: { zh: "等级", en: "Level" },
      status: { zh: "状态", en: "Status" },
      checked: { zh: "检查时间", en: "Checked" },
      // repository health and kinds
      healthOk: { zh: "正常", en: "Healthy" },
      healthDeleted: { zh: "仓库已删除", en: "Repository deleted" },
      healthRenamed: { zh: "仓库已改名", en: "Repository renamed" },
      healthMerged: { zh: "仓库已合并", en: "Repository merged" },
      healthTopicRemoved: { zh: "标签已移除", en: "Topic removed" },
      kindPlugin: { zh: "插件", en: "Plugin" },
      kindEcosystemPlugin: { zh: "生态插件", en: "Ecosystem plugin" },
      ecosystemTag: { zh: "生态", en: "Eco" },
      ecosystemPluginHint: {
        zh: "生态插件通常不声明 dsh.bundle；官方安装器会以 not-bundle 拒绝并回滚，不会作为 profile 依赖安装。普通依赖分组只展示 profile 中已有的直接依赖。",
        en: "Ecosystem plugins usually declare no dsh.bundle; the official installer rejects them as not-bundle and rolls back. The Plain dependencies group only shows direct dependencies already in the profile."
      },
      ecosystemInstallNotice: {
        zh: "该生态条目未声明 dsh.bundle。dsh.so 的 L3 安装规范会直接拦截这类包（不再进入 L4/L5），官方安装器也会以 not-bundle 拒绝并回滚，不会写入 profile。若项目有独立安装方式，请按其说明。",
        en: "This ecosystem entry declares no dsh.bundle. dsh.so blocks such packages at the L3 install spec (they no longer reach L4/L5), and the official installer rejects them as not-bundle and rolls back. Use the project’s own install instructions instead."
      },
      ecosystemProgressNote: {
        zh: "该条目未声明 dsh.bundle；L3 安装规范已拦截，官方安装器也会以 not-bundle 拒绝并回滚。",
        en: "This entry declares no dsh.bundle; it is blocked at the L3 install spec, and the official installer rejects it as not-bundle and rolls back."
      },
      ecosystemAppHint: {
        zh: "生态应用：不挂载插件能力，通常只提供源码或安装方式。",
        en: "Ecosystem app: mounts no plugin capability; usually a source repository or install instructions."
      },
      kindEcosystemApp: { zh: "生态应用", en: "Ecosystem app" },
      uncategorized: { zh: "未分类", en: "Uncategorized" },
      // verification levels, worded as what the level actually proves
      levelVerified: { zh: "运行通过", en: "Runs" },
      levelInstallTested: { zh: "安装通过", en: "Installs" },
      levelInstallSpec: { zh: "安装规范", en: "Install spec" },
      levelInstallSpecHint: {
        zh: "从 dsh 0.2.0-rc.2 起，未声明 dsh.bundle 的插件在此级被拦截，不再进入 L4/L5",
        en: "since dsh 0.2.0-rc.2 a plugin without dsh.bundle is blocked here and never reaches L4/L5"
      },
      levelStructured: { zh: "清单完整", en: "Valid manifest" },
      levelFound: { zh: "已收录", en: "Cataloged" },
      levelEcosystemApp: { zh: "生态应用", en: "Ecosystem app" },
      levelEcosystemPlugin: { zh: "生态插件", en: "Ecosystem plugin" },
      levelNotOnLadder: {
        zh: "不在 L1–L5 安装阶梯评级范围",
        en: "not rated by the L1–L5 install ladder"
      },
      levelEcosystemPluginHint: {
        zh: "未声明 dsh.bundle，官方管理器不可安装；dsh.so 从 L3 安装规范起拦截，不进入 L5 运行测试",
        en: "declares no dsh.bundle, so the official manager cannot install it; dsh.so blocks it at the L3 install spec and it never reaches L5 runtime testing"
      },
      levelUnrated: { zh: "未评级", en: "Unrated" },
      // confirmation dialogs
      confirmInstallTitle: { zh: "安装 {name}？", en: "Install {name}?" },
      confirmRemoveTitle: { zh: "卸载 {name}？", en: "Uninstall {name}?" },
      confirmBuildsTitle: { zh: "{name} 的构建脚本", en: "Build scripts for {name}" },
      confirmInstallBody: { zh: "宿主将把 {spec} 安装到当前 profile。", en: "The Host will install {spec} into this profile." },
      preflightTitle: { zh: "安装前检查", en: "Pre-install check" },
      preflightPassed: { zh: "通过", en: "Passed" },
      preflightAttention: { zh: "需留意", en: "Attention" },
      preflightPending: { zh: "检查中", en: "Checking" },
      preflightCannotCheck: { zh: "无法预检", en: "Not checked" },
      preflightLoading: {
        zh: "正在检查包信息与 DSH 兼容性…",
        en: "Checking the package and DSH compatibility…"
      },
      preflightUnavailable: {
        zh: "无法完成预检；仍可继续，官方安装器会再次校验。",
        en: "Preflight could not complete; you can continue, and the official installer will check again."
      },
      preflightNoPackage: { zh: "无法识别包信息", en: "Could not identify the package" },
      preflightPackage: { zh: "包：", en: "Package: " },
      preflightBundle: { zh: "插件 bundle", en: "plugin bundle" },
      preflightPlain: { zh: "未声明 dsh.bundle", en: "no dsh.bundle declared" },
      preflightNoBundle: {
        zh: "该包没有声明 dsh.bundle；当前 DSH 版本仍允许把它作为普通依赖安装，但它不会成为插件层、不会激活。",
        en: "This package declares no dsh.bundle; this DSH release still allows it as a plain dependency, but it never becomes a profile layer and never activates."
      },
      preflightBlocked: { zh: "L3 拦截", en: "L3 blocked" },
      preflightPackageBlockedState: { zh: "缺少 manifest", en: "No manifest" },
      preflightPackageMissing: {
        zh: "仓库根目录没有 package.json。pnpm 遇到这种仓库不会报错，而是造一个 0.0.0 占位包：装完不会成为插件层、也不会激活，因此本次安装不会发起。",
        en: "The repository root has no package.json. pnpm does not fail on that — it creates a 0.0.0 placeholder that never becomes a profile layer and never activates, so this install is not started."
      },
      preflightNested: {
        zh: "插件位于子目录 {path}；直接装根仓库只会得到占位包，请改用下面的地址。",
        en: "The plugin lives in the {path} subdirectory; installing the root only yields a placeholder, so use the spec below instead."
      },
      preflightSuggested: { zh: "建议安装地址：", en: "Suggested spec: " },
      preflightPatch: { zh: "bundle 补丁：{patch}", en: "bundle patch: {patch}" },
      preflightBundleBlocked: {
        zh: "L3 硬阻断：该包没有声明 dsh.bundle。dsh 0.2.0-rc.2 起官方安装/管理只接受声明了 bundle 的组合包，未声明者只能作为普通依赖安装、永远不会激活，因此本次安装不会发起。",
        en: "L3 hard block: this package declares no dsh.bundle. Since dsh 0.2.0-rc.2 the official install/management path only accepts declared bundle packages; a package without one can only be installed as a plain dependency and never activates, so this install is not started."
      },
      preflightUnknownBundle: { zh: "类型未知", en: "kind unknown" },
      preflightInstalled: { zh: "已在 profile 中", en: "already in the profile" },
      preflightCompatible: {
        zh: "兼容当前 DSH {version}（{range}）",
        en: "Compatible with the running DSH {version} ({range})"
      },
      preflightNoConstraint: { zh: "未声明 DSH 版本约束", en: "No DSH version constraint declared" },
      preflightUnmet: {
        zh: "声明不满足当前 DSH {version}：{requirements}",
        en: "Declared requirements do not match DSH {version}: {requirements}"
      },
      preflightMalformed: { zh: "DSH 兼容声明格式异常", en: "The DSH compatibility declaration is malformed" },
      preflightUnknown: { zh: "无法判断 DSH 兼容性", en: "Could not determine DSH compatibility" },
      preflightScripts: {
        zh: "包含安装脚本：{scripts}；安装时会要求批准",
        en: "Install scripts: {scripts}; they will require approval"
      },
      preflightContinue: {
        zh: "仍可继续；官方安装器会再次校验，失败会回滚本次 profile 变更。",
        en: "You can continue; the official installer checks again and rolls back a failed profile change."
      },
      confirmRiskLine: { zh: "风险等级：{risk}", en: "Risk level: {risk}" },
      confirmHealthLine: { zh: "仓库状态：{health}", en: "repository {health}" },
      confirmTrust: {
        // One fact, no scare: the consequence clause ("may reach your files and credentials")
        // was accurate and useless — it gives no calibration, and a third occurrence of "this
        // could be risky" in the same dialog is what teaches readers to skip the whole text.
        // What the plugin can actually do is inspectable on the detail page.
        zh: "第三方插件会以当前 profile 的权限运行。",
        en: "Third-party plugins run with this profile's permissions."
      },
      /**
       * Stated next to the risk label, not at the end of the paragraph: the registry's scans
       * are automated, and a reader who takes "low risk" as a manual audit is taking it as
       * more than it is.
       */
      scanAutomated: { zh: "（自动扫描，非人工审计）", en: " (automated scan, not a manual audit)" },
      confirmRemoveBody: { zh: "这会把该插件从当前 profile 中移除。", en: "This removes the bundle from this profile." },
      confirmLinkWarn: {
        zh: "该插件是本地 link: 依赖，指向 {path}。移除会改动 profile 的依赖，但不会删除该目录。",
        en: "This bundle is a local link: dependency pointing at {path}. Removing it changes the profile's dependency, not the directory itself."
      },
      confirmBuildsBody: { zh: "该包要求执行安装脚本：", en: "This package wants to run install scripts:" },
      confirmBuildsWarn: {
        zh: "构建脚本会以你的权限执行任意代码。只批准你信任的包。",
        en: "Build scripts run arbitrary code with your permissions. Approve only packages you trust."
      },
      confirmBuildsProfile: {
        zh: "脚本会在当前 profile 中执行；这不是隔离的预安装环境。",
        en: "The scripts run in the current profile; this is not an isolated pre-install environment."
      },
      riskAcknowledgement: { zh: "我了解风险，仍要继续", en: "I understand the risk and want to continue" },
      cancel: { zh: "取消", en: "Cancel" },
      working: { zh: "处理中…", en: "Working…" },
      approveAndRetry: { zh: "批准并重试", en: "Approve and retry" },
      // change results
      resultApplied: { zh: "{action} 已生效。", en: "{action} applied." },
      resultFailed: { zh: "{action} 失败（{code}）{detail}", en: "{action} failed ({code}){detail}" },
      resultNotBundle: {
        zh: "{action} 未完成：该包没有声明 dsh.bundle，DSH 插件管理器会拒绝并回滚；dsh.so 的 L3 安装规范同样会拦截（不会进入 L4/L5）。它不是可安装的 DSH 插件。",
        en: "{action} did not complete: the package declares no dsh.bundle, so the DSH plugin manager rejects it and rolls back; dsh.so also blocks it at the L3 install spec (it never reaches L4/L5). It is not an installable DSH plugin."
      },
      resultCancelled: { zh: "{action} 已取消。", en: "{action} was cancelled." },
      resultOverridden: {
        zh: "{action} 已保存，但被更高优先级的层覆盖。",
        en: "{action} was saved but a higher-priority layer overrides it."
      },
      resultRestart: {
        zh: "{action} 已保存，需重启 DSH 后生效（{reason}）。",
        en: "{action} is saved. Restart DSH to apply it ({reason})."
      },
      noHotReload: { zh: "该变更没有热重载", en: "no hot reload for this change" },
      // footer
      /** The credit line comes from the feed; this only joins it to the licence. */
      dataFrom: { zh: "数据来自 {attribution}（{spdx}）", en: "Data from {attribution} ({spdx})" },
      /** The licence link's tooltip, since the footer shows only the SPDX id. */
      dataLicenseHint: {
        zh: "查看 {spdx} 许可条款",
        en: "Read the {spdx} licence"
      },
      /**
       * Used until the Host reports the feed's own attribution, and if the feed ever omits it.
       * It is the string the publisher asks to be credited with, so it is not copy to be
       * translated or paraphrased — both languages read the one constant.
       */
      dataAttribution: { zh: DATA_LICENSE_ATTRIBUTION, en: DATA_LICENSE_ATTRIBUTION },
      entriesLine: { zh: "{count} 条 · 索引日期 {date}", en: "{count} entries · index of {date}" },
      // the market shell
      brandSub: { zh: "插件市场", en: "Plugin market" },
      railCollapse: { zh: "收起侧栏", en: "Collapse sidebar" },
      railExpand: { zh: "展开侧栏", en: "Expand sidebar" },
      navDiscover: { zh: "发现", en: "Discover" },
      navWorkbench: { zh: "工作台", en: "Workbench" },
      navWorkbenchHint: {
        zh: "客户端与桌面端：把 DSH 装进你每天用的工作界面。",
        en: "Desktop clients: DSH inside the work surface you use every day."
      },
      navRank: { zh: "榜单", en: "Leaderboards" },
      navInstalled: { zh: "已安装", en: "Installed" },
      navUpdates: { zh: "更新", en: "Updates" },
      navFavorites: { zh: "收藏", en: "Favorites" },
      capabilityCategories: { zh: "能力分类", en: "Capabilities" },
      categoryCount: { zh: "{n} 类", en: "{n} categories" },
      allPlugins: { zh: "全部插件", en: "All plugins" },
      indexDate: { zh: "索引日期", en: "Index date" },
      railRegistrySub: { zh: "{n} 条 · {licence}", en: "{n} entries · {licence}" },
      publishPlugin: { zh: "发布插件", en: "Publish a plugin" },
      // the header's two view controls: the panel's own palette, and the interface language
      themeToggleTitle: { zh: "主题：{mode}，点击切换", en: "Theme: {mode} — click to switch" },
      themeModeSystem: { zh: "跟随系统", en: "follow the system" },
      themeModeLight: { zh: "亮色", en: "light" },
      themeModeDark: { zh: "暗色", en: "dark" },
      languageToggle: { zh: "切换界面语言为 {lang}", en: "Switch the interface language to {lang}" },
      languageNameZh: { zh: "中文", en: "中文" },
      languageNameEn: { zh: "English", en: "English" },
      featuredEyebrow: { zh: "编辑推荐 · {domain}", en: "Editor's pick · {domain}" },
      featuredPick: { zh: "编辑精选", en: "Editor's pick" },
      /** Marks copy that is dsh.so's editorial reason for a pick, not the entry's own words. */
      editorialTag: { zh: "编辑推荐", en: "Editor's pick" },
      editorialHint: {
        zh: "dsh.so 编辑为本条精选写的推荐理由",
        en: "Why dsh.so's editors put this in the editorial list"
      },
      featuredShuffle: { zh: "换一换", en: "Shuffle" },
      featuredShuffleHint: { zh: "换一组编辑精选", en: "Draw another editor’s pick batch" },
      sortLabel: { zh: "排序", en: "Sort" },
      heroHeadline: {
        zh: "把能力装进 DSH，让想法跑起来。",
        en: "Plug capability into DSH and let the idea run."
      },
      byAuthor: { zh: "by {name}", en: "by {name}" },
      viewDetails: { zh: "查看详情", en: "View details" },
      viewAllPlugins: { zh: "查看全部插件", en: "View all plugins" },
      clearFilters: { zh: "清除筛选", en: "Clear filters" },
      recommended: { zh: "综合推荐", en: "Recommended" },
      installsShort: { zh: "安装", en: "installs" },
      installsCount: { zh: "{n} 安装", en: "{n} installs" },
      downloadsShort: { zh: "下载", en: "downloads" },
      downloadsCount: { zh: "{n} 下载", en: "{n} downloads" },
      update: { zh: "更新", en: "Update" },
      updateAvailable: { zh: "可更新 v{version}", en: "Update v{version}" },
      updateAvailableHint: { zh: "v{version} 已发布", en: "v{version} is published" },
      favoriteAction: { zh: "收藏 {name}", en: "Add {name} to favorites" },
      unfavoriteAction: { zh: "取消收藏 {name}", en: "Remove {name} from favorites" },
      searchPlaceholderWide: {
        zh: "搜索插件、能力或发布者",
        en: "Search plugins, capabilities, or publishers"
      },
      searchFavorites: { zh: "搜索收藏", en: "Search favorites" },
      clearSearch: { zh: "清除搜索", en: "Clear search" },
      searchResults: { zh: "搜索结果", en: "Search results" },
      updatesTitle: { zh: "可更新插件", en: "Plugins with updates" },
      favoritesTitle: { zh: "我的收藏", en: "Favorites" },
      searchUpdates: { zh: "搜索更新", en: "Search updates" },
      // updates
      updatesSubtitle: { zh: "检查已安装插件的新版本", en: "Newer versions of the installed plugins" },
      checkUpdates: { zh: "检查更新", en: "Check for updates" },
      checkingUpdates: { zh: "检查中…", en: "Checking…" },
      /*
       * The header reminder, about this plugin's own release.
       *
       * A newer market is the one update that changes the page the reader is looking at;
       * other plugins' updates stay in the Updates view. The version rides in the badge, so
       * the label stays short enough to sit in a pill beside the icon controls.
       */
      updateReminderLabel: { zh: "有新版本", en: "New version" },
      updateReminderTitle: {
        zh: "插件市场有新版本 v{version}，点击更新",
        en: "A newer plugin market is available: v{version} — click to update"
      },
      updatesFailed: { zh: "检查更新失败：{msg}", en: "Could not check for updates: {msg}" },
      updatesEmptyTitle: { zh: "已是最新", en: "Everything is up to date" },
      updatesEmptyText: {
        zh: "当前安装的插件没有可用更新。",
        en: "None of the installed plugins has a newer version."
      },
      updatesUncheckedTitle: { zh: "尚未检查更新", en: "No update check yet" },
      updatesUncheckedText: {
        zh: "点击「检查更新」，向 npm 查询已安装插件的可用版本。",
        en: 'Use "Check for updates" to ask npm for newer versions of the installed plugins.'
      },
      updatesGitNote: {
        zh: "Git 安装的插件不在自动检查范围内，请在「设置 → 插件」中更新。",
        en: "Git-installed plugins are not checked here; update them from Settings → Plugins."
      },
      // favorites
      favoritesSubtitle: { zh: "你收藏的插件", en: "Plugins you favorited" },
      favoritesEmptyTitle: { zh: "还没有收藏", en: "No favorites yet" },
      favoritesEmptyText: {
        zh: "点插件卡片右上角的星标，收藏会出现在这里。",
        en: "Click the star on a plugin card to add it to favorites."
      },
      favoritesMissing: { zh: "部分收藏的插件已不在索引中。", en: "Some favorite plugins are no longer in the index." },
      favoritesFailed: { zh: "无法读取收藏：{msg}", en: "Could not read favorites: {msg}" },
      // updates confirmation
      confirmUpdateTitle: { zh: "更新 {name} 到 v{version}？", en: "Update {name} to v{version}?" },
      confirmUpdateBody: {
        zh: "这会把 {name} 从 v{from} 替换为 v{to}，安装后可能需要重启 DSH。",
        en: "This replaces {name} v{from} with v{to}; DSH may need a restart afterward."
      },
      showMarkets: { zh: "显示插件市场", en: "Show plugin markets" },
      marketHiddenHint: {
        zh: "插件市场本身也收录在这份目录里，默认不列在卡片中；搜索或筛选时自动包含。",
        en: "Plugin markets list this same catalogue, so their cards are hidden here; a search or a filter includes them."
      },
      marketHiddenEmpty: {
        zh: "筛选已排除全部插件市场，可以单独把它们调出来。",
        en: "The filters left out every plugin market; you can show them on their own."
      },
      setCloudBaseTitle: { zh: "云服务地址", en: "Cloud service address" },
      setCloudBaseDesc: {
        zh: "默认使用官方地址。改成自建或本地服务后，登录、设备、同步与分享都会发往该地址；两个环境不共用会话。",
        en: "The official address is the default. A self-hosted or local service takes over sign-in, devices, sync and sharing, and the two environments keep separate sessions."
      },
      setCloudBasePlaceholder: { zh: "以 http:// 或 https:// 开头的完整地址", en: "A full address starting with http:// or https://" },
      setCloudBaseDefaultHint: { zh: "留空即使用官方地址；保存后立即生效。", en: "Leave it empty to use the official address; changes apply on save." },
      setCloudBaseReset: { zh: "恢复默认", en: "Restore default" },
      setCloudBaseEffective: { zh: "当前生效：{url}", en: "In use: {url}" },
      setCloudBaseInsecure: {
        zh: "未加密连接（http 且非本机）：同一网络下的流量可被读取，仅建议在可信任的网络中使用。",
        en: "Unencrypted (http, not loopback): traffic on this network can be read; use it only on a network you trust."
      },
      setCloudBaseSaved: { zh: "云服务地址已更新，请重新登录。", en: "Cloud address updated; please sign in again." },
      setCloudBaseReasonWhitespace: { zh: "地址不能包含空格。", en: "The address cannot contain spaces." },
      setCloudBaseReasonRelative: { zh: "请填写以 http:// 或 https:// 开头的完整地址。", en: "Enter a full address starting with http:// or https://." },
      setCloudBaseReasonUnparsable: { zh: "无法解析这个地址。", en: "This address cannot be parsed." },
      setCloudBaseReasonNotHttp: { zh: "只支持 http 或 https。", en: "Only http and https are supported." },
      setCloudBaseReasonCredentials: { zh: "地址不能包含用户名或密码。", en: "The address cannot include a username or password." },
      setCloudBaseReasonQuery: { zh: "地址不能带查询参数或片段。", en: "The address cannot carry a query string or fragment." }
    };
    var current = DEFAULT_LANG;
    function resolveLang(active) {
      const value = String(active || "").toLowerCase();
      if (value.startsWith("en")) return "en";
      return DEFAULT_LANG;
    }
    var LANG_STORAGE_KEY = "dsh-market-next:language";
    var langListeners = /* @__PURE__ */ new Set();
    function subscribeLang(listener) {
      langListeners.add(listener);
      return () => langListeners.delete(listener);
    }
    function setLang(lang) {
      if (current === lang) return;
      current = lang;
      for (const listener of langListeners) listener();
    }
    function loadSavedLang() {
      try {
        if (typeof window === "undefined") return null;
        const value = window.localStorage.getItem(LANG_STORAGE_KEY);
        return value === "zh" || value === "en" ? value : null;
      } catch {
        return null;
      }
    }
    function saveLang(lang) {
      try {
        if (typeof window === "undefined") return;
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
      }
    }
    function getLang() {
      return current;
    }
    function t(key, params) {
      const entry = DICT[key];
      const template = entry === void 0 ? key : entry[current];
      if (params === void 0) return template;
      return template.replace(/\{(\w+)\}/g, (whole, name) => {
        const value = params[name];
        return value === void 0 ? whole : String(value);
      });
    }
    function riskLabel(risk) {
      const key = RISK_KEYS[risk];
      return key === void 0 ? risk : t(key);
    }
    var RISK_KEYS = {
      // "unknown" is a state with a name in the interface; printing the raw word read as a bug.
      unknown: "riskPending",
      low: "riskLow",
      medium: "riskMedium",
      high: "riskHigh",
      critical: "riskCritical"
    };
    function levelLabel(level, label) {
      const published = typeof label === "string" ? label.trim() : "";
      if (published !== "" && !/^(L\d)\s*·\s*(.+)$/.test(published)) return published;
      const suffix = published === "" ? "" : /^(L\d)\s*·\s*(.+)$/.exec(published)?.[2]?.trim().toLowerCase() ?? "";
      if (suffix === "ecosystem app") return t("levelEcosystemApp");
      if (suffix === "ecosystem plugin") return t("levelEcosystemPlugin");
      switch (level) {
        case 5:
          return t("levelVerified");
        case 4:
          return t("levelInstallTested");
        case 3:
          return t("levelInstallSpec");
        case 2:
          return t("levelStructured");
        case 1:
          return t("levelFound");
        default:
          return published === "" ? t("levelUnrated") : published;
      }
    }
    function scopeDetail(info, runtimeVersion) {
      const local = typeof runtimeVersion === "string" && runtimeVersion !== "" ? runtimeVersion : "—";
      switch (info.state) {
        case "current":
          if (info.match === "line" && typeof info.current?.version === "string") {
            return t("scopeDetailLine", { tested: info.current.version, local, core: coreVersion(local) });
          }
          return t("scopeDetailCurrent", { version: local });
        case "current-failed":
          return t("scopeDetailFailed", { version: local });
        case "historical": {
          const version = typeof info.latestPassed?.version === "string" ? info.latestPassed.version : "—";
          const date = formatShortDate(info.latestPassed?.checkedAt);
          return t("scopeDetailHistorical", { version, date, local });
        }
        case "never":
          return t("scopeDetailNever");
        default:
          return t("scopeDetailUnscoped");
      }
    }
    function versionLabel(version) {
      switch (version.kind) {
        case "installed":
        case "pinned":
          return version.value === null ? t("versionUnknown") : `v${version.value}`;
        case "tested":
          return version.value === null ? t("versionUnknown") : t("versionTested", { version: `v${version.value}` });
        case "floating":
          return t("versionLatest");
        default:
          return t("versionUnknown");
      }
    }
    function versionDetail(version) {
      switch (version.kind) {
        case "installed":
          return t("versionInstalledHint", { version: `v${version.value ?? "—"}` });
        case "pinned":
          return t("versionPinnedHint", { version: `v${version.value ?? "—"}` });
        case "tested":
          return t("versionTestedHint", { version: `v${version.value ?? "—"}` });
        case "floating":
          return version.ref === null ? t("versionLatestHint") : t("versionRefHint", { ref: version.ref });
        default:
          return t("versionUnknownHint");
      }
    }
    function formatShortDate(value) {
      if (value === void 0) return "—";
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return "—";
      const pad = (part) => String(part).padStart(2, "0");
      return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())}`;
    }
    function healthLabel(status) {
      if (status === "deleted") return t("healthDeleted");
      if (status === "renamed") return t("healthRenamed");
      if (status === "merged") return t("healthMerged");
      if (status === "topic-removed") return t("healthTopicRemoved");
      return t("healthOk");
    }
    function kindLabel(kind) {
      if (kind === "ecosystem-app") return t("kindEcosystemApp");
      if (kind === "ecosystem-plugin") return t("kindEcosystemPlugin");
      return t("kindPlugin");
    }
    var CATEGORY_ORDER = [
      "developer",
      "desktop",
      "browser",
      "vision",
      "knowledge",
      "terminal",
      "finance",
      "media",
      "content",
      "game",
      "security",
      "automation",
      "launcher",
      "productivity",
      "data",
      "network",
      "ui",
      "storage",
      "ai",
      "interface"
    ];
    var CATEGORY_RANK = new Map(CATEGORY_ORDER.map((topic, index) => [topic, index]));
    function domainLabel(domain) {
      const entry = DOMAIN_NAMES[domain];
      return entry === void 0 ? domain : entry[current];
    }
    var DOMAIN_NAMES = {
      knowledge: { zh: "记忆与知识", en: "Memory & knowledge" },
      office: { zh: "办公与文档", en: "Office & docs" },
      files: { zh: "文件与数据", en: "Files & data" },
      web: { zh: "联网与搜索", en: "Web & search" },
      ai: { zh: "模型与智能体", en: "Models & agents" },
      dev: { zh: "开发工作流", en: "Dev workflow" },
      connect: { zh: "连接与集成", en: "Connect & integrate" },
      appearance: { zh: "外观与皮肤", en: "Look & feel" },
      desktop: { zh: "客户端与桌面端", en: "Desktop & clients" },
      creator: { zh: "创作与媒体", en: "Creation & media" },
      runtime: { zh: "运行与终端", en: "Runtime & terminal" },
      security: { zh: "安全与审计", en: "Security & audit" },
      interface: { zh: "界面功能增强", en: "Interface add-ons" },
      finance: { zh: "金融与交易", en: "Finance & trading" },
      client: { zh: "工作台", en: "Workbench" },
      life: { zh: "娱乐与生活", en: "Fun & life" }
    };
    function compact(value) {
      if (current === "zh") {
        if (value >= 1e8) return `${(value / 1e8).toFixed(1)}亿`;
        if (value >= 1e4) return `${(value / 1e4).toFixed(1)}万`;
        return String(value);
      }
      if (value >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
      if (value >= 1e3) return `${(value / 1e3).toFixed(1)}k`;
      return String(value);
    }
    function formatDate(value) {
      if (value === null || value === void 0 || value === "") return "—";
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return "—";
      return date.toISOString().slice(0, 10);
    }

    // src/plugin/controller.ts
    function unwrap(result) {
      if (result.ok) return result.value;
      const code = result.error?.code;
      const message = result.error?.message;
      throw new Error(message ?? code ?? "the plugin manager refused the request");
    }
    var SELF_NAME = "dsh-market-next";
    function isSelfBundle(name) {
      return name.slice(name.lastIndexOf("/") + 1) === SELF_NAME;
    }
    function createController(ctx) {
      const resolve = () => {
        try {
          return ctx?.remote?.pluginManager;
        } catch {
          return void 0;
        }
      };
      const remoteEvents = () => {
        try {
          return ctx?.remote;
        } catch {
          return void 0;
        }
      };
      const required = () => {
        const remote = resolve();
        if (remote === void 0) {
          throw new Error("the plugin manager is not available in this build");
        }
        return remote;
      };
      return {
        /** A getter, so the answer follows the namespace rather than the boot order. */
        get available() {
          return resolve() !== void 0;
        },
        listBundles: async () => {
          return unwrap(await required().listBundles({}));
        },
        install: async (spec, options) => {
          const remote = required();
          const payload = {};
          if (options?.approvedBuilds !== void 0) payload.approvedBuilds = options.approvedBuilds;
          if (options?.requestId !== void 0) payload.requestId = options.requestId;
          if (options?.registry !== void 0) payload.registry = options.registry;
          return unwrap(await remote.installBundle(spec, payload));
        },
        onInstallLog: (listener) => {
          const events = remoteEvents();
          if (events === void 0 || typeof events.$on !== "function") return () => {
          };
          try {
            return events.$on("plugin-manager/install-log", listener);
          } catch {
            return () => {
            };
          }
        },
        onBundlesChanged: (listener) => {
          const events = remoteEvents();
          if (events === void 0 || typeof events.$on !== "function") return () => {
          };
          try {
            return events.$on("plugin-manager/changed", listener);
          } catch {
            return () => {
            };
          }
        },
        cancelInstall: async (requestId) => {
          const remote = required();
          return unwrap(await remote.cancelInstall(requestId));
        },
        registries: async () => {
          const remote = required();
          return unwrap(
            await remote.registries()
          );
        },
        remove: async (name) => unwrap(await required().removeBundle(name)),
        setEnabled: async (name, enabled) => unwrap(await required().setBundleEnabled(name, enabled)),
        listVersions: async (name) => {
          const remote = required();
          if (typeof remote.listVersions !== "function") {
            throw new Error("this build cannot list versions");
          }
          return unwrap(await remote.listVersions(name, {}));
        },
        updateBundle: async (name, version) => {
          const remote = required();
          const update = remote.updateBundle;
          if (typeof update !== "function") {
            throw new Error("this build cannot update bundles");
          }
          return unwrap(await update.call(remote, name, version, {}));
        }
      };
    }

    // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
    var import_react3 = require("react");

    // node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
    var toKebabCase = (string) => string?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

    // node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
    function toLucideIconData(iconName, iconNode, aliases = []) {
      if (iconNode == null) {
        throw new Error("[lucide]: iconNode is required when icon name is used");
      }
      return {
        name: toKebabCase(iconName),
        size: 24,
        node: iconNode,
        ...aliases.length > 0 ? { aliases } : {}
      };
    }

    // node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
    var toCamelCase = (string) => {
      let out = "";
      let upperNext = false;
      for (const ch of string) {
        if (ch === "-" || ch === "_" || ch <= " ") {
          upperNext = out.length > 0;
          continue;
        }
        if (out.length === 0) {
          out += ch.toLowerCase();
        } else {
          out += upperNext ? ch.toUpperCase() : ch;
        }
        upperNext = false;
      }
      return out;
    };

    // node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
    var toPascalCase = (string) => {
      const camelCase = toCamelCase(string);
      return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
    };

    // node_modules/lucide-react/dist/esm/Icon.mjs
    var import_react2 = require("react");

    // node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
    var mergeClasses = (...classes) => classes.filter((className, index, array) => {
      return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();

    // node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
    var defaultAttributes = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    };

    // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
    function isDefined(value) {
      return value !== null && value !== void 0;
    }
    function buildLucideIconNode(icon, params = {}) {
      const attributeNames = params.attributeNames ?? {};
      const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
      const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
      const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
      const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
      const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
      const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
      const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
      const calculatedStrokeWidth = params.absoluteStrokeWidth ? Number(params.strokeWidth ?? defaultAttributes["stroke-width"]) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]) : params.strokeWidth ?? defaultAttributes["stroke-width"];
      const attributes = {
        ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
          attrs[getAttributeName(attrName)] = value;
          return attrs;
        }, {}),
        ..."color" in params && params.color && {
          [getAttributeName("stroke")]: params.color
        },
        ..."size" in params && isDefined(params.size) && {
          [getAttributeName("width")]: params.size,
          [getAttributeName("height")]: params.size
        },
        ..."width" in params && isDefined(params.width) && {
          [getAttributeName("width")]: params.width
        },
        ..."height" in params && isDefined(params.height) && {
          [getAttributeName("height")]: params.height
        },
        [getAttributeName("stroke-width")]: calculatedStrokeWidth,
        ...className && {
          [getAttributeName("class")]: className
        },
        [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
        ...params.hasA11yProp === false ? {
          [getAttributeName("aria-hidden")]: "true"
        } : {},
        ..."attributes" in params && params.attributes
      };
      return [
        "svg",
        attributes,
        icon.node.map((child) => {
          const [name, attrs, children] = child;
          const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
          return children ? [name, nextAttrs, children] : [name, nextAttrs];
        })
      ];
    }

    // node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
    function buildLucideIconForReact(icon, params = {}) {
      return buildLucideIconNode(icon, {
        ...params,
        attributeNames: {
          ...params.attributeNames,
          class: "className",
          "stroke-width": "strokeWidth",
          "stroke-linecap": "strokeLinecap",
          "stroke-linejoin": "strokeLinejoin",
          "vector-effect": "vectorEffect"
        }
      });
    }

    // node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
    var hasA11yProp = (props) => {
      for (const prop in props) {
        if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
          return true;
        }
      }
      return false;
    };

    // node_modules/lucide-react/dist/esm/context.mjs
    var import_react = require("react");
    var LucideContext = (0, import_react.createContext)({});
    var useLucideContext = () => (0, import_react.useContext)(LucideContext);

    // node_modules/lucide-react/dist/esm/Icon.mjs
    var Icon = (0, import_react2.forwardRef)(
      ({
        color,
        size,
        width,
        height,
        strokeWidth,
        absoluteStrokeWidth,
        nonScalingStroke,
        className = "",
        children,
        iconNode = [],
        icon = {
          node: iconNode,
          aliases: [],
          size: 24
        },
        ...rest
      }, ref) => {
        const {
          size: contextSize = 24,
          strokeWidth: contextStrokeWidth = 2,
          absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
          nonScalingStroke: contextNonScalingStroke = false,
          color: contextColor = "currentColor",
          className: contextClass = ""
        } = useLucideContext() ?? {};
        const hasAccessibleProp = Boolean(children) || hasA11yProp(rest);
        const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
          color: color ?? contextColor,
          width: width ?? size ?? contextSize,
          height: height ?? size ?? contextSize,
          strokeWidth: strokeWidth ?? contextStrokeWidth,
          absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
          nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
          className: mergeClasses(contextClass, className),
          hasA11yProp: hasAccessibleProp,
          attributes: rest
        });
        return (0, import_react2.createElement)(
          name,
          {
            ref,
            ...svgAttributes
          },
          [
            ...builtIconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
            ...Array.isArray(children) ? children : [children]
          ]
        );
      }
    );

    // node_modules/lucide-react/dist/esm/createLucideIcon.mjs
    function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
      const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
      const Component = (0, import_react3.forwardRef)(
        ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
          ref,
          icon: iconData,
          className,
          ...props
        })
      );
      if (iconData.name) {
        Component.displayName = toPascalCase(iconData.name);
      }
      return Component;
    }

    // node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
    var __iconData = {
      name: "arrow-right",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
      ]
    };
    __iconData.node;
    var ArrowRight = createLucideIcon(__iconData);

    // node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
    var __iconData2 = {
      name: "arrow-up-right",
      size: 24,
      node: [
        ["path", { d: "M7 7h10v10", key: "1tivn9" }],
        ["path", { d: "M7 17 17 7", key: "1vkiza" }]
      ]
    };
    __iconData2.node;
    var ArrowUpRight = createLucideIcon(__iconData2);

    // node_modules/lucide-react/dist/esm/icons/arrow-up.mjs
    var __iconData3 = {
      name: "arrow-up",
      size: 24,
      node: [
        ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
        ["path", { d: "M12 19V5", key: "x0mq9r" }]
      ]
    };
    __iconData3.node;
    var ArrowUp = createLucideIcon(__iconData3);

    // node_modules/lucide-react/dist/esm/icons/chart-column.mjs
    var __iconData4 = {
      name: "chart-column",
      size: 24,
      node: [
        ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
        ["path", { d: "M18 17V9", key: "2bz60n" }],
        ["path", { d: "M13 17V5", key: "1frdt8" }],
        ["path", { d: "M8 17v-3", key: "17ska0" }]
      ],
      aliases: ["bar-chart-3"]
    };
    __iconData4.node;
    var ChartColumn = createLucideIcon(__iconData4);

    // node_modules/lucide-react/dist/esm/icons/check.mjs
    var __iconData5 = {
      name: "check",
      size: 24,
      node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
    };
    __iconData5.node;
    var Check = createLucideIcon(__iconData5);

    // node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
    var __iconData6 = {
      name: "chevron-down",
      size: 24,
      node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
    };
    __iconData6.node;
    var ChevronDown = createLucideIcon(__iconData6);

    // node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
    var __iconData7 = {
      name: "chevron-left",
      size: 24,
      node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
    };
    __iconData7.node;
    var ChevronLeft = createLucideIcon(__iconData7);

    // node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
    var __iconData8 = {
      name: "chevron-right",
      size: 24,
      node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
    };
    __iconData8.node;
    var ChevronRight = createLucideIcon(__iconData8);

    // node_modules/lucide-react/dist/esm/icons/clipboard-paste.mjs
    var __iconData9 = {
      name: "clipboard-paste",
      size: 24,
      node: [
        ["path", { d: "M11 14h10", key: "1w8e9d" }],
        ["path", { d: "M16 4h2a2 2 0 0 1 2 2v1.344", key: "1e62lh" }],
        ["path", { d: "m17 18 4-4-4-4", key: "z2g111" }],
        [
          "path",
          { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113", key: "bjbb7m" }
        ],
        ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1", key: "ublpy" }]
      ]
    };
    __iconData9.node;
    var ClipboardPaste = createLucideIcon(__iconData9);

    // node_modules/lucide-react/dist/esm/icons/clock-3.mjs
    var __iconData10 = {
      name: "clock-3",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 6v6h4", key: "135r8i" }]
      ]
    };
    __iconData10.node;
    var Clock3 = createLucideIcon(__iconData10);

    // node_modules/lucide-react/dist/esm/icons/compass.mjs
    var __iconData11 = {
      name: "compass",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        [
          "path",
          {
            d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
            key: "9ktpf1"
          }
        ]
      ]
    };
    __iconData11.node;
    var Compass = createLucideIcon(__iconData11);

    // node_modules/lucide-react/dist/esm/icons/copy.mjs
    var __iconData12 = {
      name: "copy",
      size: 24,
      node: [
        ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
        ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
      ]
    };
    __iconData12.node;
    var Copy = createLucideIcon(__iconData12);

    // node_modules/lucide-react/dist/esm/icons/download.mjs
    var __iconData13 = {
      name: "download",
      size: 24,
      node: [
        ["path", { d: "M12 15V3", key: "m9g1x1" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
        ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
      ]
    };
    __iconData13.node;
    var Download = createLucideIcon(__iconData13);

    // node_modules/lucide-react/dist/esm/icons/external-link.mjs
    var __iconData14 = {
      name: "external-link",
      size: 24,
      node: [
        ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
        ["path", { d: "M10 14 21 3", key: "gplh6r" }],
        ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
      ]
    };
    __iconData14.node;
    var ExternalLink = createLucideIcon(__iconData14);

    // node_modules/lucide-react/dist/esm/icons/funnel.mjs
    var __iconData15 = {
      name: "funnel",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
            key: "sc7q7i"
          }
        ]
      ],
      aliases: ["filter"]
    };
    __iconData15.node;
    var Funnel = createLucideIcon(__iconData15);

    // node_modules/lucide-react/dist/esm/icons/heart.mjs
    var __iconData16 = {
      name: "heart",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
            key: "mvr1a0"
          }
        ]
      ]
    };
    __iconData16.node;
    var Heart = createLucideIcon(__iconData16);

    // node_modules/lucide-react/dist/esm/icons/info.mjs
    var __iconData17 = {
      name: "info",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 16v-4", key: "1dtifu" }],
        ["path", { d: "M12 8h.01", key: "e9boi3" }]
      ]
    };
    __iconData17.node;
    var Info = createLucideIcon(__iconData17);

    // node_modules/lucide-react/dist/esm/icons/languages.mjs
    var __iconData18 = {
      name: "languages",
      size: 24,
      node: [
        ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
        ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
        ["path", { d: "M2 5h12", key: "or177f" }],
        ["path", { d: "M7 2h1", key: "1t2jsx" }],
        ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
        ["path", { d: "M14 18h6", key: "1m8k6r" }]
      ]
    };
    __iconData18.node;
    var Languages = createLucideIcon(__iconData18);

    // node_modules/lucide-react/dist/esm/icons/laptop.mjs
    var __iconData19 = {
      name: "laptop",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",
            key: "1pdavp"
          }
        ],
        ["path", { d: "M20.054 15.987H3.946", key: "14rxg9" }]
      ]
    };
    __iconData19.node;
    var Laptop = createLucideIcon(__iconData19);

    // node_modules/lucide-react/dist/esm/icons/layout-dashboard.mjs
    var __iconData20 = {
      name: "layout-dashboard",
      size: 24,
      node: [
        ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
        ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
        ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
        ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
      ]
    };
    __iconData20.node;
    var LayoutDashboard = createLucideIcon(__iconData20);

    // node_modules/lucide-react/dist/esm/icons/layout-grid.mjs
    var __iconData21 = {
      name: "layout-grid",
      size: 24,
      node: [
        ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
        ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
        ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
        ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
      ]
    };
    __iconData21.node;
    var LayoutGrid = createLucideIcon(__iconData21);

    // node_modules/lucide-react/dist/esm/icons/life-buoy.mjs
    var __iconData22 = {
      name: "life-buoy",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "m4.93 4.93 4.24 4.24", key: "1ymg45" }],
        ["path", { d: "m14.83 9.17 4.24-4.24", key: "1cb5xl" }],
        ["path", { d: "m14.83 14.83 4.24 4.24", key: "q42g0n" }],
        ["path", { d: "m9.17 14.83-4.24 4.24", key: "bqpfvv" }],
        ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }]
      ]
    };
    __iconData22.node;
    var LifeBuoy = createLucideIcon(__iconData22);

    // node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
    var __iconData23 = {
      name: "loader-circle",
      size: 24,
      node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
      aliases: ["loader-2"]
    };
    __iconData23.node;
    var LoaderCircle = createLucideIcon(__iconData23);

    // node_modules/lucide-react/dist/esm/icons/mail.mjs
    var __iconData24 = {
      name: "mail",
      size: 24,
      node: [
        ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
        ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
      ]
    };
    __iconData24.node;
    var Mail = createLucideIcon(__iconData24);

    // node_modules/lucide-react/dist/esm/icons/message-square-plus.mjs
    var __iconData25 = {
      name: "message-square-plus",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
            key: "18887p"
          }
        ],
        ["path", { d: "M12 8v6", key: "1ib9pf" }],
        ["path", { d: "M9 11h6", key: "1fldmi" }]
      ]
    };
    __iconData25.node;
    var MessageSquarePlus = createLucideIcon(__iconData25);

    // node_modules/lucide-react/dist/esm/icons/moon.mjs
    var __iconData26 = {
      name: "moon",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
            key: "kfwtm"
          }
        ]
      ]
    };
    __iconData26.node;
    var Moon = createLucideIcon(__iconData26);

    // node_modules/lucide-react/dist/esm/icons/monitor.mjs
    var __iconData27 = {
      name: "monitor",
      size: 24,
      node: [
        ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
        ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
        ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
      ]
    };
    __iconData27.node;
    var Monitor = createLucideIcon(__iconData27);

    // node_modules/lucide-react/dist/esm/icons/package-plus.mjs
    var __iconData28 = {
      name: "package-plus",
      size: 24,
      node: [
        ["path", { d: "M12 22V12", key: "d0xqtd" }],
        ["path", { d: "M16 17h6", key: "1ook5g" }],
        ["path", { d: "M19 14v6", key: "1ckrd5" }],
        [
          "path",
          {
            d: "M21 10.535V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955",
            key: "28k6lz"
          }
        ],
        ["path", { d: "M3.29 7 12 12l8.71-5", key: "19ckod" }],
        ["path", { d: "m7.5 4.27 8.997 5.148", key: "9yrvtv" }]
      ]
    };
    __iconData28.node;
    var PackagePlus = createLucideIcon(__iconData28);

    // node_modules/lucide-react/dist/esm/icons/package.mjs
    var __iconData29 = {
      name: "package",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
            key: "1a0edw"
          }
        ],
        ["path", { d: "M12 22V12", key: "d0xqtd" }],
        ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
        ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
      ]
    };
    __iconData29.node;
    var Package = createLucideIcon(__iconData29);

    // node_modules/lucide-react/dist/esm/icons/panel-left.mjs
    var __iconData30 = {
      name: "panel-left",
      size: 24,
      node: [
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
        ["path", { d: "M9 3v18", key: "fh3hqa" }]
      ],
      aliases: ["sidebar"]
    };
    __iconData30.node;
    var PanelLeft = createLucideIcon(__iconData30);

    // node_modules/lucide-react/dist/esm/icons/plus.mjs
    var __iconData31 = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }]
      ]
    };
    __iconData31.node;
    var Plus = createLucideIcon(__iconData31);

    // node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
    var __iconData32 = {
      name: "refresh-cw",
      size: 24,
      node: [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }]
      ]
    };
    __iconData32.node;
    var RefreshCw = createLucideIcon(__iconData32);

    // node_modules/lucide-react/dist/esm/icons/rotate-cw.mjs
    var __iconData33 = {
      name: "rotate-cw",
      size: 24,
      node: [
        ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
      ]
    };
    __iconData33.node;
    var RotateCw = createLucideIcon(__iconData33);

    // node_modules/lucide-react/dist/esm/icons/search.mjs
    var __iconData34 = {
      name: "search",
      size: 24,
      node: [
        ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
        ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
      ]
    };
    __iconData34.node;
    var Search = createLucideIcon(__iconData34);

    // node_modules/lucide-react/dist/esm/icons/settings.mjs
    var __iconData35 = {
      name: "settings",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
            key: "1i5ecw"
          }
        ],
        ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
      ]
    };
    __iconData35.node;
    var Settings = createLucideIcon(__iconData35);

    // node_modules/lucide-react/dist/esm/icons/shield-check.mjs
    var __iconData36 = {
      name: "shield-check",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
            key: "oel41y"
          }
        ],
        ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
      ]
    };
    __iconData36.node;
    var ShieldCheck = createLucideIcon(__iconData36);

    // node_modules/lucide-react/dist/esm/icons/star.mjs
    var __iconData37 = {
      name: "star",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
            key: "r04s7s"
          }
        ]
      ]
    };
    __iconData37.node;
    var Star = createLucideIcon(__iconData37);

    // node_modules/lucide-react/dist/esm/icons/store.mjs
    var __iconData38 = {
      name: "store",
      size: 24,
      node: [
        ["path", { d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5", key: "slp6dd" }],
        [
          "path",
          {
            d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
            key: "o0xfot"
          }
        ],
        ["path", { d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05", key: "wn3emo" }]
      ]
    };
    __iconData38.node;
    var Store = createLucideIcon(__iconData38);

    // node_modules/lucide-react/dist/esm/icons/sun.mjs
    var __iconData39 = {
      name: "sun",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
        ["path", { d: "M12 2v2", key: "tus03m" }],
        ["path", { d: "M12 20v2", key: "1lh1kg" }],
        ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
        ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
        ["path", { d: "M2 12h2", key: "1t8f8n" }],
        ["path", { d: "M20 12h2", key: "1q8mjw" }],
        ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
        ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
      ]
    };
    __iconData39.node;
    var Sun = createLucideIcon(__iconData39);

    // node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
    var __iconData40 = {
      name: "triangle-exclamation-point",
      size: 24,
      node: [
        [
          "path",
          {
            d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
            key: "wmoenq"
          }
        ],
        ["path", { d: "M12 9v4", key: "juzpu7" }],
        ["path", { d: "M12 17h.01", key: "p32p05" }]
      ],
      aliases: ["alert-triangle", "triangle-alert"]
    };
    __iconData40.node;
    var TriangleExclamationPoint = createLucideIcon(__iconData40);

    // node_modules/lucide-react/dist/esm/icons/user.mjs
    var __iconData41 = {
      name: "user",
      size: 24,
      node: [
        ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
        ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
      ]
    };
    __iconData41.node;
    var User = createLucideIcon(__iconData41);

    // node_modules/lucide-react/dist/esm/icons/x.mjs
    var __iconData42 = {
      name: "x",
      size: 24,
      node: [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
      ]
    };
    __iconData42.node;
    var X = createLucideIcon(__iconData42);

    // src/plugin/icons.tsx
    var import_jsx_runtime = require("react/jsx-runtime");
    var SIZE = 15;
    function make(Icon2) {
      return function PanelIcon({
        size = SIZE,
        className,
        strokeWidth = 1.6,
        label
      }) {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          Icon2,
          {
            size,
            strokeWidth,
            className,
            "aria-hidden": label === void 0 ? true : void 0,
            "aria-label": label,
            focusable: "false"
          }
        );
      };
    }
    function IconBrandMark({ size = 18, className }) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          className,
          "aria-hidden": "true",
          focusable: "false",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 4h6.5a8 8 0 0 1 0 16H6V4Z", stroke: "currentColor", strokeWidth: "2" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.5 9h2a3 3 0 0 1 0 6h-2V9Z", fill: "currentColor", fillOpacity: ".55" })
          ]
        }
      );
    }
    var IconSearch = make(Search);
    var IconRefresh = make(RotateCw);
    var IconRefreshCw = make(RefreshCw);
    var IconStar = make(Star);
    var IconDownload = make(Download);
    var IconPlus = make(Plus);
    var IconSettings = make(Settings);
    var IconClose = make(X);
    var IconInfo = make(Info);
    var IconChevronDown = make(ChevronDown);
    var IconChevronLeft = make(ChevronLeft);
    var IconChevronRight = make(ChevronRight);
    var IconPanelLeft = make(PanelLeft);
    var IconShield = make(ShieldCheck);
    var IconCheck = make(Check);
    var IconCopy = make(Copy);
    var IconClipboardPaste = make(ClipboardPaste);
    var IconFilter = make(Funnel);
    var IconArrowUp = make(ArrowUp);
    var IconExternal = make(ArrowUpRight);
    var IconExternalLink = make(ExternalLink);
    var IconSpinner = make(LoaderCircle);
    var IconPackageAdd = make(PackagePlus);
    var IconStore = make(Store);
    var IconWarning = make(TriangleExclamationPoint);
    var IconCompass = make(Compass);
    var IconWorkbench = make(LayoutDashboard);
    var IconChart = make(ChartColumn);
    var IconGrid = make(LayoutGrid);
    var IconArrowRight = make(ArrowRight);
    var IconClock = make(Clock3);
    var IconHeart = make(Heart);
    var IconMail = make(Mail);
    var IconIssue = make(MessageSquarePlus);
    var IconSupport = make(LifeBuoy);
    var IconPackage = make(Package);
    var IconSun = make(Sun);
    var IconMoon = make(Moon);
    var IconMonitor = make(Monitor);
    var IconLanguages = make(Languages);
    var IconUser = make(User);
    var IconLaptop = make(Laptop);

    // src/plugin/add-market-action.tsx
    var import_jsx_runtime2 = require("react/jsx-runtime");
    function AddFromMarketAction({ onDismiss, onOpen }) {
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "dsh-market-next dsh-market-next--inline", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: "dsh-market-next__add-action",
          onClick: () => {
            onDismiss();
            onOpen();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(IconStore, { className: "dsh-market-next__add-action-icon", size: 14, strokeWidth: 1.4 }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "dsh-market-next__add-action-body", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-market-next__add-action-title", children: t("addFromMarket") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "dsh-market-next__add-action-desc", children: t("addFromMarketHint") })
            ] })
          ]
        }
      ) });
    }

    // src/api/types.ts
    var TOPICS = [
      "ai",
      "automation",
      "browser",
      "content",
      "data",
      "desktop",
      "developer",
      "finance",
      "game",
      "interface",
      "knowledge",
      "launcher",
      "media",
      "network",
      "productivity",
      "security",
      "storage",
      "terminal",
      "ui",
      "vision"
    ];
    var DOMAINS = [
      "knowledge",
      "office",
      "files",
      "web",
      "ai",
      "dev",
      "connect",
      "appearance",
      "desktop",
      "creator",
      "runtime",
      "security",
      "interface",
      "finance",
      "client",
      "life"
    ];
    var WORKBENCH_DOMAIN = "client";
    var DOMAIN_PINNED = [WORKBENCH_DOMAIN];
    function orderDomains(facets) {
      const rank = (facet) => {
        const index = DOMAIN_PINNED.indexOf(String(facet.id));
        return index === -1 ? DOMAIN_PINNED.length : index;
      };
      return [...facets].sort((left, right) => rank(left) - rank(right));
    }
    var RISKS = ["critical", "high", "medium", "low"];
    var LEVELS = [5, 4, 3, 2, 1];
    var HEALTH = ["ok", "deleted", "renamed", "merged", "topic-removed"];
    var KINDS = ["plugin", "ecosystem-plugin", "ecosystem-app"];
    var SORTS = ["relevance", "stars", "quality", "name", "level", "risk"];

    // src/api/query-state.ts
    var VIEWS = ["market", "installed", "updates", "favorites", "account"];
    var HASH_PREFIX = "#dsh-market-next";
    var DEFAULT_KINDS = ["plugin"];
    var DEFAULT_LEVELS = [5];
    function defaultQuery() {
      return {
        view: "market",
        q: "",
        levels: [...DEFAULT_LEVELS],
        risks: [],
        kinds: [...DEFAULT_KINDS],
        topics: [],
        domains: [],
        author: "",
        health: [],
        installable: false,
        market: null,
        rank: false,
        sort: "quality",
        sortExplicit: false,
        offset: 0,
        peekId: ""
      };
    }
    function isWorkbench(state) {
      return state.view === "market" && !state.rank && state.author === "" && state.domains.length === 1 && state.domains[0] === WORKBENCH_DOMAIN;
    }
    function keepKnown(raw, allowed) {
      const accepted = new Set(allowed.map((value) => String(value)));
      const seen = /* @__PURE__ */ new Set();
      const out = [];
      for (const value of raw) {
        if (!accepted.has(value) || seen.has(value)) continue;
        seen.add(value);
        out.push(value);
      }
      return out;
    }
    function sameLevels(levels, fallback) {
      if (levels.length !== fallback.length) return false;
      const set = new Set(fallback);
      return levels.every((level) => set.has(level));
    }
    function sameKinds(kinds, fallback) {
      if (kinds.length !== fallback.length) return false;
      const set = new Set(fallback);
      return kinds.every((kind) => set.has(kind));
    }
    function splitList(value) {
      if (value === null || value === "") return [];
      return value.split(",").map((part) => part.trim()).filter((part) => part !== "");
    }
    function decodeHash(hash) {
      const state = defaultQuery();
      const raw = typeof hash === "string" ? hash.replace(/^#/, "") : "";
      if (raw === "" || !raw.startsWith("dsh-market-next")) return { state, owned: false };
      const afterPrefix = raw.slice("dsh-market-next".length);
      const entryMatch = /^\/entry\b/.exec(afterPrefix);
      const queryStart = afterPrefix.indexOf("?");
      const params = new URLSearchParams(queryStart >= 0 ? afterPrefix.slice(queryStart + 1) : "");
      if (entryMatch) {
        state.peekId = (params.get("id") || "").slice(0, 200);
      }
      const view = params.get("view");
      if (view !== null && VIEWS.includes(view)) state.view = view;
      state.q = (params.get("q") || "").slice(0, 200);
      state.levels = params.has("level") ? keepKnown(splitList(params.get("level")), LEVELS).map(Number) : [...DEFAULT_LEVELS];
      state.risks = keepKnown(splitList(params.get("risk")), RISKS);
      state.kinds = params.has("kind") ? keepKnown(splitList(params.get("kind")), KINDS) : [...DEFAULT_KINDS];
      state.topics = keepKnown(splitList(params.get("topic")), TOPICS);
      state.domains = keepKnown(splitList(params.get("domain")), DOMAINS);
      state.author = (params.get("author") || "").slice(0, 80);
      state.health = keepKnown(splitList(params.get("health")), HEALTH);
      state.installable = params.get("installable") === "1";
      state.market = params.get("market") === "1" ? true : params.get("market") === "0" ? false : null;
      state.rank = params.get("feed") === "rank";
      const sort = params.get("sort");
      if (sort !== null && SORTS.includes(sort)) {
        state.sort = sort;
        state.sortExplicit = true;
      }
      const offset = Number(params.get("offset") || "0");
      state.offset = Number.isFinite(offset) && offset > 0 ? Math.floor(offset) : 0;
      if (!entryMatch) state.peekId = (params.get("id") || "").slice(0, 200);
      return { state, owned: true };
    }
    function encodeHash(state) {
      const params = new URLSearchParams();
      if (state.view !== "market") params.set("view", state.view);
      if (state.q !== "") params.set("q", state.q);
      if (!sameLevels(state.levels, DEFAULT_LEVELS)) params.set("level", state.levels.join(","));
      if (state.risks.length > 0) params.set("risk", state.risks.join(","));
      if (!sameKinds(state.kinds, DEFAULT_KINDS)) params.set("kind", state.kinds.join(","));
      if (state.topics.length > 0) params.set("topic", state.topics.join(","));
      if (state.domains.length > 0) params.set("domain", state.domains.join(","));
      if (state.author !== "") params.set("author", state.author);
      if (state.health.length > 0) params.set("health", state.health.join(","));
      if (state.installable) params.set("installable", "1");
      if (state.market === true) params.set("market", "1");
      if (state.market === false) params.set("market", "0");
      if (state.rank) params.set("feed", "rank");
      if (state.sort !== "quality" || state.sortExplicit) params.set("sort", state.sort);
      if (state.offset > 0) params.set("offset", String(state.offset));
      const query = params.toString();
      if (state.peekId !== "") {
        const entry = `/entry?id=${encodeURIComponent(state.peekId)}`;
        return query === "" ? `${HASH_PREFIX}${entry}` : `${HASH_PREFIX}${entry}&${query}`;
      }
      return query === "" ? `${HASH_PREFIX}` : `${HASH_PREFIX}?${query}`;
    }
    function activeFilterCount(state) {
      let count = 0;
      if (!sameLevels(state.levels, DEFAULT_LEVELS)) count += 1;
      if (state.risks.length > 0) count += 1;
      if (!sameKinds(state.kinds, DEFAULT_KINDS)) count += 1;
      if (state.topics.length > 0) count += 1;
      if (state.domains.length > 0) count += 1;
      if (state.author !== "") count += 1;
      if (state.health.length > 0) count += 1;
      if (state.installable) count += 1;
      if (state.market === true) count += 1;
      return count;
    }
    function toSearchParams(state, limit) {
      const params = { limit: String(limit), offset: String(state.offset) };
      if (state.q !== "") params.q = state.q;
      if (state.levels.length > 0) params.level = state.levels.join(",");
      if (state.risks.length > 0) params.risk = state.risks.join(",");
      if (state.kinds.length > 0) params.kind = state.kinds.join(",");
      if (state.topics.length > 0) params.topic = state.topics.join(",");
      if (state.domains.length > 0) params.domain = state.domains.join(",");
      if (state.author !== "") params.author = state.author;
      if (state.health.length > 0) params.health = state.health.join(",");
      if (state.installable) params.installable = "1";
      if (state.market === true) params.market = "1";
      if (state.market === false) params.market = "0";
      params.sort = state.q !== "" && !state.sortExplicit ? "relevance" : state.sort;
      return params;
    }

    // src/plugin/hash.ts
    var listeners = /* @__PURE__ */ new Set();
    var lastWritten = "";
    var panelActive = false;
    function subscribeHash(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    }
    function readHash() {
      return decodeHash(window.location.hash);
    }
    function writeHash(state) {
      const next = encodeHash(state);
      if (next === lastWritten) return;
      lastWritten = next;
      try {
        window.history.replaceState(window.history.state, "", next);
      } catch {
      }
    }
    function clearHash() {
      if (!decodeHash(window.location.hash).owned) return;
      lastWritten = "";
      try {
        const url = `${window.location.pathname}${window.location.search}`;
        window.history.replaceState(window.history.state, "", url);
      } catch {
      }
    }
    function setPanelActive(active) {
      if (panelActive === active) return;
      panelActive = active;
      if (!active) clearHash();
    }
    function installHashNavigation(ctx) {
      const { state, owned } = readHash();
      if (owned) {
        lastWritten = window.location.hash;
        const selectPanel = ctx.layout?.selectPanel;
        if (typeof selectPanel === "function") {
          try {
            selectPanel.call(ctx.layout, PANEL_ID);
          } catch {
          }
        }
        dispatch(state);
      }
      const onHashChange = () => {
        if (window.location.hash === lastWritten) return;
        const decoded = readHash();
        if (!decoded.owned) return;
        lastWritten = window.location.hash;
        dispatch(decoded.state);
      };
      window.addEventListener("hashchange", onHashChange);
      window.addEventListener("popstate", onHashChange);
      return () => {
        window.removeEventListener("hashchange", onHashChange);
        window.removeEventListener("popstate", onHashChange);
        listeners.clear();
        clearHash();
      };
    }
    function dispatch(state) {
      for (const listener of listeners) {
        try {
          listener(state);
        } catch {
        }
      }
    }

    // src/plugin/icon.tsx
    var import_jsx_runtime3 = require("react/jsx-runtime");
    function MarketIcon({ size = 18 }) {
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IconStore, { size, strokeWidth: 1.7 });
    }

    // src/plugin/panel.tsx
    var import_react22 = require("react");

    // src/plugin/theme.ts
    var THEME_STORAGE_KEY = "dsh-market-next:theme";
    var listeners2 = /* @__PURE__ */ new Set();
    var current2 = null;
    function loadSavedThemeMode() {
      try {
        if (typeof window === "undefined") return null;
        const value = window.localStorage.getItem(THEME_STORAGE_KEY);
        return value === "light" || value === "dark" ? value : null;
      } catch {
        return null;
      }
    }
    function saveThemeMode(mode) {
      try {
        if (typeof window === "undefined") return;
        if (mode === "system") window.localStorage.removeItem(THEME_STORAGE_KEY);
        else window.localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch {
      }
    }
    function getThemeMode() {
      if (current2 === null) current2 = loadSavedThemeMode() ?? "system";
      return current2;
    }
    function setThemeMode(mode) {
      if (getThemeMode() === mode) return;
      current2 = mode;
      saveThemeMode(mode);
      for (const listener of listeners2) listener();
    }
    function subscribeThemeMode(listener) {
      listeners2.add(listener);
      return () => {
        listeners2.delete(listener);
      };
    }
    function nextThemeMode(mode) {
      return mode === "system" ? "light" : mode === "light" ? "dark" : "system";
    }
    function themeModeKey(mode) {
      return mode === "light" ? "themeModeLight" : mode === "dark" ? "themeModeDark" : "themeModeSystem";
    }

    // src/api/client.ts
    var ApiError = class extends Error {
      /** Stable code such as `network`, `invalid-query`, or `http-502`. */
      code;
      /**
       * @param code - the Host code, or `network` for a transport failure.
       * @param message - human-readable reason.
       */
      constructor(code, message) {
        super(message);
        this.name = "ApiError";
        this.code = code;
      }
    };
    function apiUrl(route, params = {}, lang = null) {
      const url = new URL(`${API_PREFIX}${route}`, document.baseURI);
      for (const [key, value] of Object.entries(params)) {
        if (value === null || value === void 0 || value === "") continue;
        url.searchParams.set(key, String(value));
      }
      if (!url.searchParams.has("lang")) url.searchParams.set("lang", lang ?? getLang());
      return url.toString();
    }
    async function apiGet(route, params = {}, options = {}) {
      let response;
      try {
        response = await fetch(apiUrl(route, params), {
          headers: { accept: "application/json" },
          signal: options.signal
        });
      } catch (error) {
        if (isAbort(error)) throw error;
        throw new ApiError("network", messageOf(error));
      }
      const body = await readEnvelope(response);
      if (!response.ok || body.ok !== true) {
        throw new ApiError(body.code || `http-${response.status}`, body.error || `HTTP ${response.status}`);
      }
      return body.data;
    }
    async function apiRefresh(options = {}) {
      let response;
      try {
        response = await fetch(apiUrl("/refresh", { force: options.force ? "1" : null }), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: "{}"
        });
      } catch (error) {
        throw new ApiError("network", messageOf(error));
      }
      const body = await readEnvelope(response);
      if (!response.ok || body.ok !== true) {
        throw new ApiError(body.code || `http-${response.status}`, body.error || `HTTP ${response.status}`);
      }
      return body.data;
    }
    async function readEnvelope(response) {
      try {
        return await response.json();
      } catch {
        return { ok: false, code: `http-${response.status}`, error: "the Host answered with a non-JSON body" };
      }
    }
    function isAbort(error) {
      return error instanceof DOMException && error.name === "AbortError";
    }
    function messageOf(error) {
      return error instanceof Error ? error.message : String(error);
    }
    function apiPerf(phase, ms, detail) {
      try {
        const body = JSON.stringify({ phase, ms: Math.round(ms), detail: detail ?? "" });
        void fetch(`${API_PREFIX}/perf`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body,
          keepalive: true
        }).catch(() => {
        });
      } catch {
      }
    }

    // src/api/report.ts
    function reportInstall(input) {
      try {
        const failure = !input.ok;
        const body = JSON.stringify({
          spec: input.spec,
          ok: input.ok,
          ...typeof input.name === "string" && input.name !== "" ? { name: input.name } : {},
          ...typeof input.version === "string" && input.version !== "" ? { version: input.version } : {},
          ...failure && typeof input.error === "string" && input.error !== "" ? { error: input.error } : {}
        });
        void fetch(`${REPORT_API_PREFIX}/report`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body,
          // Let the request outlive a panel that unmounts right after an install.
          keepalive: true
        }).catch(() => {
        });
      } catch {
      }
    }

    // src/api/installation.ts
    function isOfficialBundle(bundle) {
      return bundle.official || bundle.name.startsWith("@deepseek-ai/");
    }
    function isLinked(bundle) {
      const source = bundle.source;
      if (typeof source !== "string" || source === "") return false;
      return source.startsWith("link:") || source.includes("link:");
    }
    function linkedTarget(bundle) {
      const source = bundle.source;
      if (typeof source !== "string") return null;
      const match = /link:(.+)$/.exec(source);
      return match ? match[1].trim() : null;
    }
    function installStateOf(bundle) {
      if (bundle.availability === "installation") return { status: "provided", bundle };
      if (!bundle.installed) return { status: "not-installed" };
      if (bundle.readOnlyReason !== void 0) {
        return {
          status: "installed-unmanaged",
          reason: bundle.readOnlyReason === "management-required" ? "This bundle is managed outside the profile." : "This bundle cannot be addressed by the profile patch.",
          bundle
        };
      }
      return { status: "installed", version: bundle.version, bundle };
    }
    function findBundleForSpec(bundles, spec) {
      if (spec === null) return void 0;
      const exact = bundles.find(
        (bundle) => bundle.source === spec || bundle.installTarget?.spec === spec
      );
      if (exact !== void 0) return exact;
      const key = specKey(spec);
      const loose = bundles.find(
        (bundle) => bundle.source !== void 0 && specKey(bundle.source) === key || bundle.installTarget?.spec !== void 0 && specKey(bundle.installTarget.spec) === key
      );
      if (loose !== void 0) return loose;
      return bundles.find((bundle) => bundle.name === key);
    }
    function specKey(spec) {
      const text = spec.trim();
      const hosted = /^(github|gitlab|bitbucket):([^#\s]+)/i.exec(text);
      if (hosted !== null) return `${hosted[1].toLowerCase()}:${hosted[2]}`;
      if (/^link:/i.test(text)) return text;
      if (/^[a-z][a-z0-9+.-]*:\/\//i.test(text)) return text.replace(/#.*$/, "");
      const at = text.lastIndexOf("@");
      return at > 0 ? text.slice(0, at) : text;
    }

    // src/plugin/links.ts
    var UTM_SOURCE = "xingcha-lab@dsh-market-next";
    var LEGACY_BY_LICENCE_URL = "https://creativecommons.org/licenses/by/4.0/";
    var LEGACY_BY_LICENCE_NAME = "CC BY 4.0";
    function withDshUtm(href) {
      try {
        const url = new URL(href);
        if (!/(^|\.)dsh\.so$/i.test(url.hostname)) return href;
        const hash = url.hash;
        url.hash = "";
        url.searchParams.set("utm_source", UTM_SOURCE);
        const query = url.toString().replace(/%40/g, "@");
        return hash === "" ? query : query + hash;
      } catch {
        return href;
      }
    }
    function licenceIdOf(reported) {
      const trimmed = typeof reported === "string" ? reported.trim() : "";
      return trimmed === "" ? DATA_LICENSE_SPDX : trimmed;
    }
    function licenceUrlOf(spdx) {
      if (spdx === "CC-BY-4.0") return LEGACY_BY_LICENCE_URL;
      return DATA_LICENSE_URL;
    }
    function licenceNameOf(reported) {
      return licenceIdOf(reported) === "CC-BY-4.0" ? LEGACY_BY_LICENCE_NAME : DATA_LICENSE_NAME;
    }

    // src/plugin/data.ts
    var import_react4 = require("react");
    var PAGE_SIZE = 50;
    var CATALOGUE_REFRESH_AGE_MS = 12 * 60 * 60 * 1e3;
    function catalogueNeedsRefresh(savedAt, now = Date.now()) {
      if (!Number.isFinite(savedAt) || savedAt <= 0) return true;
      return now - savedAt >= CATALOGUE_REFRESH_AGE_MS;
    }
    function useLang() {
      return (0, import_react4.useSyncExternalStore)(subscribeLang, getLang, getLang);
    }
    function useStatus() {
      const [status, setStatus] = (0, import_react4.useState)(null);
      const [statusError, setStatusError] = (0, import_react4.useState)(null);
      const [nonce, setNonce] = (0, import_react4.useState)(0);
      const lang = useLang();
      (0, import_react4.useEffect)(() => {
        let cancelled = false;
        const controller = new AbortController();
        apiGet("/status", {}, { signal: controller.signal }).then((data) => {
          if (cancelled) return;
          setStatus(data);
          setStatusError(null);
        }).catch((error) => {
          if (cancelled || isAbort(error)) return;
          setStatusError(error instanceof Error ? error.message : String(error));
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [nonce, lang]);
      const reloadStatus = (0, import_react4.useCallback)(() => setNonce((value) => value + 1), []);
      return { status, statusError, reloadStatus };
    }
    function useListing(query, refreshToken) {
      const [page, setPage] = (0, import_react4.useState)(null);
      const [loaded, setLoaded] = (0, import_react4.useState)([]);
      const [loading, setLoading] = (0, import_react4.useState)(false);
      const [error, setError] = (0, import_react4.useState)(null);
      const [retryToken, setRetryToken] = (0, import_react4.useState)(0);
      const requestRef = (0, import_react4.useRef)(0);
      const lang = useLang();
      const enabled = query.view === "market" && !query.rank;
      const params = (0, import_react4.useMemo)(() => toSearchParams(query, PAGE_SIZE), [query]);
      const requestKey = JSON.stringify(params);
      (0, import_react4.useEffect)(() => {
        if (!enabled) return;
        const controller = new AbortController();
        const requestId = requestRef.current + 1;
        requestRef.current = requestId;
        setLoading(true);
        apiGet("/search", params, { signal: controller.signal }).then((data) => {
          if (requestRef.current !== requestId) return;
          setPage(data);
          setLoaded(data.entries);
          setError(null);
          setLoading(false);
        }).catch((failure) => {
          if (requestRef.current !== requestId || isAbort(failure)) return;
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        });
        return () => controller.abort();
      }, [enabled, requestKey, refreshToken, retryToken, lang]);
      const inFlight = (0, import_react4.useRef)(false);
      const showMore = (0, import_react4.useCallback)(() => {
        if (page === null || page.nextOffset === null || loading || inFlight.current) return;
        inFlight.current = true;
        setLoading(true);
        const params2 = toSearchParams(query, PAGE_SIZE);
        params2.offset = String(page.nextOffset);
        apiGet("/search", params2).then((next) => {
          setPage(next);
          setLoaded((current3) => {
            const seen = new Set(current3.map((entry) => entry.id));
            return [...current3, ...next.entries.filter((entry) => !seen.has(entry.id))];
          });
          setError(null);
          setLoading(false);
        }).catch((failure) => {
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        }).finally(() => {
          inFlight.current = false;
        });
      }, [page, loading, query]);
      const retry = (0, import_react4.useCallback)(() => setRetryToken((value) => value + 1), []);
      return { state: { page, loading, error, loaded }, showMore, retry };
    }
    function useEntries(ids) {
      const [entries, setEntries] = (0, import_react4.useState)([]);
      const [loading, setLoading] = (0, import_react4.useState)(false);
      const [error, setError] = (0, import_react4.useState)(null);
      const key = ids.join(",");
      const lang = useLang();
      (0, import_react4.useEffect)(() => {
        if (key === "") {
          setEntries([]);
          setLoading(false);
          setError(null);
          return void 0;
        }
        let cancelled = false;
        const controller = new AbortController();
        setLoading(true);
        apiGet("/entries", { ids: key }, { signal: controller.signal }).then((data) => {
          if (cancelled) return;
          setEntries(Array.isArray(data.entries) ? data.entries : []);
          setError(null);
          setLoading(false);
        }).catch((failure) => {
          if (cancelled || isAbort(failure)) return;
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [key, lang]);
      return { entries, loading, error };
    }
    function useRefresh() {
      const [refreshing, setRefreshing] = (0, import_react4.useState)(false);
      const [error, setError] = (0, import_react4.useState)(null);
      const refresh = (0, import_react4.useCallback)(async (force = false) => {
        setRefreshing(true);
        try {
          const outcome = await apiRefresh({ force });
          setError(null);
          return outcome;
        } catch (failure) {
          setError(failure instanceof Error ? failure.message : String(failure));
          return null;
        } finally {
          setRefreshing(false);
        }
      }, []);
      return { refreshing, refresh, error };
    }

    // src/plugin/favorites.ts
    var import_react5 = require("react");
    var STORAGE_KEY = "dsh-market-next:favorites:v1";
    var LEGACY_STORAGE_KEY = "dsh-so-market:favorites:v1";
    var EVENT = "dsh-market-next:favorites";
    function carryLegacyKey() {
      try {
        if (window.localStorage.getItem(STORAGE_KEY) !== null) return;
        const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacy === null || legacy === "") return;
        window.localStorage.setItem(STORAGE_KEY, legacy);
        window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      } catch {
      }
    }
    function read() {
      try {
        carryLegacyKey();
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw === null || raw === "") return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return [...new Set(parsed.filter((value) => typeof value === "string" && value !== ""))];
      } catch {
        return [];
      }
    }
    function write(ids) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
      } catch {
      }
      try {
        window.dispatchEvent(new CustomEvent(EVENT));
      } catch {
      }
    }
    function useFavorites() {
      const [ids, setIds] = (0, import_react5.useState)(() => read());
      (0, import_react5.useEffect)(() => {
        const sync = () => setIds(read());
        window.addEventListener(EVENT, sync);
        window.addEventListener("storage", sync);
        return () => {
          window.removeEventListener(EVENT, sync);
          window.removeEventListener("storage", sync);
        };
      }, []);
      const has = (0, import_react5.useCallback)((id) => ids.includes(id), [ids]);
      const toggle2 = (0, import_react5.useCallback)((id) => {
        if (id === "") return;
        const current3 = read();
        const next = current3.includes(id) ? current3.filter((value) => value !== id) : [id, ...current3];
        write(next);
        setIds(next);
      }, []);
      return { ids, count: ids.length, has, toggle: toggle2 };
    }

    // src/plugin/runtime.ts
    function bootReleaseVersion() {
      try {
        const graph = globalThis.__DSH_BOOT__;
        const version = graph?.release?.version;
        return typeof version === "string" && version.trim() !== "" ? version.trim() : null;
      } catch {
        return null;
      }
    }

    // src/plugin/infinite.ts
    var import_react6 = require("react");
    var PRELOAD_MARGIN = "600px";
    function shouldLoad(hasMore, loading, visible) {
      return hasMore && !loading && visible;
    }
    function useInfiniteScroll({
      hasMore,
      loading,
      onReach
    }) {
      const sentinel = (0, import_react6.useRef)(null);
      const callback = (0, import_react6.useRef)(onReach);
      const state = (0, import_react6.useRef)({ hasMore, loading });
      const visible = (0, import_react6.useRef)(false);
      callback.current = onReach;
      state.current = { hasMore, loading };
      (0, import_react6.useEffect)(() => {
        const node = sentinel.current;
        if (node === null) return void 0;
        if (typeof IntersectionObserver === "undefined") return void 0;
        const scrollRoot = findScrollParent(node);
        const observer = new IntersectionObserver(
          (entries) => {
            const entry = entries[0];
            if (entry === void 0) return;
            visible.current = entry.isIntersecting;
            if (!entry.isIntersecting) return;
            if (!shouldLoad(state.current.hasMore, state.current.loading, true)) return;
            callback.current();
          },
          { root: scrollRoot, rootMargin: `0px 0px ${PRELOAD_MARGIN} 0px`, threshold: 0 }
        );
        observer.observe(node);
        const recompute = () => {
          observer.unobserve(node);
          observer.observe(node);
        };
        const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(recompute);
        if (resize !== null && scrollRoot !== null) resize.observe(scrollRoot);
        return () => {
          visible.current = false;
          resize?.disconnect();
          observer.disconnect();
        };
      }, [hasMore]);
      (0, import_react6.useEffect)(() => {
        if (!shouldLoad(hasMore, loading, visible.current)) return;
        callback.current();
      }, [loading, hasMore]);
      return sentinel;
    }
    function findScrollParent(node) {
      let current3 = node.parentElement;
      for (; ; ) {
        if (current3 === null) return null;
        const style = window.getComputedStyle(current3);
        if (/(auto|scroll|overlay)/.test(style.overflowY)) return current3;
        current3 = current3.parentElement;
      }
    }

    // src/plugin/dialogs.tsx
    var import_react7 = require("react");
    var import_jsx_runtime4 = require("react/jsx-runtime");
    function isInstallableSpec(raw) {
      const value = raw.trim();
      if (value === "") return false;
      if (/\s/.test(value)) return false;
      if (/^@[a-z0-9][\w.-]*\/[a-z0-9][\w.-]*(@[\w.^~><=*|-]+)?$/i.test(value)) return true;
      if (/^[a-z0-9][\w.-]*(@[\w.^~><=*|-]+)?$/i.test(value)) return true;
      if (/^github:[\w.-]+\/[\w.-]+(#[\w./-]+)?$/i.test(value)) return true;
      if (/^https?:\/\/[\w.-]+\/[\w./-]+$/.test(value)) return true;
      return false;
    }
    var NPM_MIRRORS = [
      { label: "npmmirror", url: NPMMIRROR_REGISTRY },
      { labelKey: "npmMirrorTencent", url: "https://mirrors.cloud.tencent.com/npm/" },
      { label: "npmjs", url: "https://registry.npmjs.org" }
    ];
    function isNpmSpec(spec) {
      const value = spec.trim();
      if (value === "") return false;
      if (/^(github|gitlab|bitbucket):/i.test(value)) return false;
      if (/^(https?:\/\/|link:|file:|git\+|git@)/i.test(value)) return false;
      return true;
    }
    function InstallAcceleration({ spec, install }) {
      if (install === void 0) return null;
      const github = /^(github|gitlab|bitbucket):/i.test(spec.trim());
      if (github) {
        const enabled = (install.proxy ?? "").trim() !== "";
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-market-next__install-accel", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__install-accel-hint", children: enabled ? t("installAccelAuto") : t("installAccelOff") }) });
      }
      if (!isNpmSpec(spec) || install.onChangeRegistry === void 0) return null;
      const value = install.registry;
      const options = [
        { label: t("registryHost"), url: "" },
        ...NPM_MIRRORS.map((mirror) => ({
          label: mirror.labelKey === void 0 ? mirror.label ?? mirror.url : t(mirror.labelKey),
          url: mirror.url
        }))
      ];
      if (value !== "" && !options.some((option) => option.url === value)) {
        options.unshift({ label: t("currentSetting", { url: value }), url: value });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__install-accel", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("label", { className: "dsh-market-next__install-accel-label", htmlFor: "dshso-install-accel", children: t("installAccelNpm") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "select",
          {
            id: "dshso-install-accel",
            className: "dsh-market-next__install-accel-select",
            value,
            onChange: (event) => install.onChangeRegistry?.(event.target.value),
            children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: option.url, children: option.label }, option.url === "" ? "default" : option.url))
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__install-accel-hint", children: t("installAccelHint") })
      ] });
    }
    function PreflightSummary({
      result,
      loading,
      error
    }) {
      const compatibility = result?.compatibility;
      const noBundle = result?.bundle === false;
      const bundleBlocked = result?.bundleBlocked === true;
      const packageBlocked = result?.packageBlocked === true;
      const blocked = result?.blocked === true;
      const tone = blocked ? "danger" : loading || error !== null || compatibility === void 0 || compatibility.state === "unknown" ? "pending" : compatibility.state === "unmet" || compatibility.state === "malformed" || noBundle || result?.suggested !== null || result?.installed === true || (result?.scripts.length ?? 0) > 0 ? "warn" : "ok";
      const status = loading ? t("preflightPending") : packageBlocked ? t("preflightPackageBlockedState") : blocked ? t("preflightBlocked") : error !== null || compatibility === void 0 || compatibility.state === "unknown" ? t("preflightCannotCheck") : tone === "ok" ? t("preflightPassed") : tone === "warn" ? t("preflightAttention") : t("preflightPending");
      const requirements = compatibility === void 0 ? "" : Object.entries(compatibility.requirements).map(([name, range]) => name + " " + range).join(" · ");
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: `dsh-market-next__preflight is-${tone}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__preflight-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("preflightTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: `dsh-market-next__preflight-state is-${tone}`, children: status })
        ] }),
        loading ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightLoading") }) : error !== null ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightUnavailable") }) : result === null || compatibility === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightUnavailable") }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: result.name === null ? t("preflightNoPackage") : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            t("preflightPackage"),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("code", { children: [
              result.name,
              result.version === null ? "" : "@" + result.version
            ] }),
            " · ",
            result.bundle === null ? t("preflightUnknownBundle") : result.bundle ? t("preflightBundle") : t("preflightPlain"),
            result.installed ? " · " + t("preflightInstalled") : ""
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: compatibility.state === "met" ? compatibility.range === null ? t("preflightNoConstraint") : t("preflightCompatible", {
            version: result.currentDsh ?? "—",
            range: compatibility.range
          }) : compatibility.state === "unmet" ? t("preflightUnmet", {
            version: result.currentDsh ?? "—",
            requirements
          }) : compatibility.state === "malformed" ? t("preflightMalformed") : t("preflightUnknown") }),
          packageBlocked && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightPackageMissing") }),
          result.suggested !== null && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "dsh-market-next__preflight-line", children: [
            t("preflightNested", { path: result.suggested.path }),
            result.suggested.spec === null ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
              " ",
              t("preflightSuggested"),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: result.suggested.spec })
            ] })
          ] }),
          result.bundle === true && result.bundlePatch !== null && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightPatch", { patch: result.bundlePatch }) }),
          result.bundle === false && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: bundleBlocked ? t("preflightBundleBlocked") : t("preflightNoBundle") }),
          result.scripts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightScripts", { scripts: result.scripts.join(", ") }) }),
          !blocked && (compatibility.state !== "met" || result.installed || result.scripts.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__preflight-line", children: t("preflightContinue") })
        ] })
      ] });
    }
    function ConfirmDialog({ request, onCancel, onConfirm, busy, install }) {
      const [accepted, setAccepted] = (0, import_react7.useState)(false);
      const [spec, setSpec] = (0, import_react7.useState)("");
      const [preflight, setPreflight] = (0, import_react7.useState)(null);
      const [preflightLoading, setPreflightLoading] = (0, import_react7.useState)(false);
      const [preflightError, setPreflightError] = (0, import_react7.useState)(null);
      const addKind = request.kind === "add";
      const specOk = addKind ? isInstallableSpec(spec) : true;
      const needsRiskAck = request.kind === "install" && (request.risk === "high" || request.risk === "critical" || request.health === "deleted");
      const installSpec = request.kind === "install" ? request.spec : null;
      const installRegistry = install?.registry ?? "";
      (0, import_react7.useEffect)(() => {
        if (installSpec === null) {
          setPreflight(null);
          setPreflightLoading(false);
          setPreflightError(null);
          return void 0;
        }
        let cancelled = false;
        const controller = new AbortController();
        setPreflight(null);
        setPreflightLoading(true);
        setPreflightError(null);
        apiGet(
          "/preflight",
          { spec: installSpec, registry: installRegistry },
          { signal: controller.signal }
        ).then((data) => {
          if (cancelled) return;
          setPreflight(data);
          setPreflightLoading(false);
        }).catch((error) => {
          if (cancelled || isAbort(error)) return;
          setPreflightError(error instanceof Error ? error.message : String(error));
          setPreflightLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [installSpec, installRegistry]);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "dsh-market-next__overlay", role: "presentation", onClick: onCancel, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "div",
        {
          className: "dsh-market-next__dialog",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "dsh-market-next-dialog-title",
          onClick: (event) => event.stopPropagation(),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__dialog-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { id: "dsh-market-next-dialog-title", children: dialogTitle(request) }),
              addKind && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-market-next__dialog-close", onClick: onCancel, "aria-label": t("close"), title: t("close"), children: "×" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__dialog-body", children: [
              dialogBody(request, spec, setSpec, specOk, install),
              request.kind === "install" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                PreflightSummary,
                {
                  result: preflight,
                  loading: preflightLoading,
                  error: preflightError
                }
              )
            ] }),
            needsRiskAck && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "dsh-market-next__check", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { type: "checkbox", checked: accepted, onChange: (event) => setAccepted(event.target.checked) }),
              t("riskAcknowledgement")
            ] }),
            addKind ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__button dsh-market-next__button--primary dsh-market-next__button--block",
                onClick: () => onConfirm(accepted, spec.trim(), null),
                disabled: busy || !specOk,
                children: busy ? t("working") : confirmLabel(request)
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__dialog-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onCancel, disabled: busy, children: t("cancel") }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "button",
                {
                  type: "button",
                  className: `dsh-market-next__button ${request.kind === "remove" ? "dsh-market-next__button--danger" : "dsh-market-next__button--primary"}`,
                  onClick: () => onConfirm(accepted, void 0, preflight?.name ?? null),
                  disabled: busy || needsRiskAck && !accepted || preflight?.blocked === true,
                  children: busy ? t("working") : confirmLabel(request)
                }
              )
            ] })
          ]
        }
      ) });
    }
    function dialogTitle(request) {
      if (request.kind === "add") return t("addPluginTitle");
      if (request.kind === "install") return t("confirmInstallTitle", { name: request.title });
      if (request.kind === "remove") return t("confirmRemoveTitle", { name: request.title });
      if (request.kind === "update") return t("confirmUpdateTitle", { name: request.title, version: request.to });
      return t("confirmBuildsTitle", { name: request.title });
    }
    function dialogBody(request, spec, setSpec, specOk, install) {
      if (request.kind === "add") {
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__muted", children: t("addPluginBody") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "input",
            {
              className: "dsh-market-next__input",
              value: spec,
              placeholder: t("addPluginPlaceholder"),
              "aria-label": t("addPluginPlaceholder"),
              autoFocus: true,
              onChange: (event) => setSpec(event.target.value),
              onKeyDown: (event) => {
                if (event.key === "Enter" && specOk) event.currentTarget.focus();
              }
            }
          ),
          spec.trim() !== "" && !specOk && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__notice dsh-market-next__notice--warn", children: t("addPluginInvalid") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AddFormGuide, { install })
        ] });
      }
      if (request.kind === "install") {
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t("confirmInstallBody", { spec: request.spec }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "dsh-market-next__muted", children: [
            t("confirmRiskLine", { risk: riskLabel(request.risk) }),
            request.risk !== "unknown" ? t("scanAutomated") : "",
            request.health !== "ok" ? ` · ${t("confirmHealthLine", { health: healthLabel(request.health) })}` : "",
            "。",
            " ",
            t("confirmTrust")
          ] }),
          request.source !== null && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "dsh-market-next__muted", children: [
            t("sourceRepo"),
            "：",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: withDshUtm(request.source), target: "_blank", rel: "noopener noreferrer", children: request.source })
          ] }),
          request.ecosystem === true && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__notice", children: t("ecosystemInstallNotice") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(InstallAcceleration, { spec: request.spec, install })
        ] });
      }
      if (request.kind === "update") {
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t("confirmUpdateBody", { name: request.title, from: request.from, to: request.to }) });
      }
      if (request.kind === "remove") {
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t("confirmRemoveBody") }),
          request.linked && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__notice dsh-market-next__notice--warn", children: t("confirmLinkWarn", { path: request.target ?? "—" }) })
        ] });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t("confirmBuildsBody") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "dsh-market-next__script-list", children: request.scripts.map((script) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: script }) }, script)) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__muted", children: t("confirmBuildsWarn") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__muted", children: t("confirmBuildsProfile") })
      ] });
    }
    function confirmLabel(request) {
      if (request.kind === "add") return t("install");
      if (request.kind === "install") return t("install");
      if (request.kind === "remove") return t("uninstall");
      if (request.kind === "update") return t("update");
      return t("approveAndRetry");
    }
    function describeResult(result, action) {
      if (result.application === "failed") {
        const code = result.error?.code ?? "unknown";
        const detail = result.error?.diagnostic ?? "";
        if (code === "not-bundle" || code === "no-bundle") {
          return { text: t("resultNotBundle", { action }), tone: "danger" };
        }
        return {
          text: t("resultFailed", { action, code, detail: detail !== "" ? `：${detail}` : "" }),
          tone: "danger"
        };
      }
      if (result.application === "cancelled") {
        return { text: t("resultCancelled", { action }), tone: "warn" };
      }
      if (result.application === "overridden") {
        return { text: t("resultOverridden", { action }), tone: "warn" };
      }
      if (result.application === "restart-required") {
        return {
          text: t("resultRestart", { action, reason: result.restartReason ?? t("noHotReload") }),
          tone: "warn"
        };
      }
      return { text: t("resultApplied", { action }), tone: "ok" };
    }
    function AddFormGuide({ install }) {
      const [open, setOpen] = (0, import_react7.useState)(false);
      const value = install?.registry ?? "";
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__add-form-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
            "button",
            {
              type: "button",
              className: `dsh-market-next__add-guide-toggle${open ? " is-open" : ""}`,
              "aria-expanded": open,
              onClick: () => setOpen((current3) => !current3),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("svg", { viewBox: "0 0 16 16", width: "12", height: "12", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("path", { d: "M6.2 4.5 9.7 8l-3.5 3.5" }) }),
                t("addPluginGuide")
              ]
            }
          ),
          install !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "dsh-market-next__add-source", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t("installRegistry") }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
              "select",
              {
                className: "dsh-market-next__add-source-select",
                value: value === NPMMIRROR_REGISTRY ? "mirror" : value === "" ? "host" : "custom",
                onChange: (event) => {
                  const next = event.target.value;
                  if (next === "mirror") install.onChangeRegistry(NPMMIRROR_REGISTRY);
                  else if (next === "host") install.onChangeRegistry("");
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "host", children: t("registryHostShort") }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "mirror", children: "npmmirror" }),
                  value !== "" && value !== NPMMIRROR_REGISTRY && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "custom", children: value })
                ]
              }
            )
          ] })
        ] }),
        open && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "dsh-market-next__add-guide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("ul", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "dsh-plugin-whale-pet" }),
              t("addGuidePackage")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "dsh-plugin-whale-pet@0.1.2" }),
              t("addGuideVersion")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "github:owner/repo#v1.0.0" }),
              t("addGuideGitHub")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "D:\\plugins\\my-plugin" }),
              t("addGuideLocal")
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__muted", children: t("addGuideBuilds") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "dsh-market-next__add-warning", children: t("addPluginWarning") })
      ] });
    }

    // src/plugin/back-to-top.tsx
    var import_react8 = require("react");
    var import_jsx_runtime5 = require("react/jsx-runtime");
    var SHOW_AFTER_PX = 320;
    function scrollParentOf(node) {
      let styled = null;
      let current3 = node?.parentElement ?? null;
      while (current3 !== null) {
        const overflowY = window.getComputedStyle(current3).overflowY;
        if (/(auto|scroll|overlay)/.test(overflowY)) {
          if (current3.scrollHeight > current3.clientHeight + 1) return current3;
          if (styled === null) styled = current3;
        }
        current3 = current3.parentElement;
      }
      return styled;
    }
    function BackToTop() {
      const anchor = (0, import_react8.useRef)(null);
      const [visible, setVisible] = (0, import_react8.useState)(false);
      (0, import_react8.useEffect)(() => {
        const read2 = () => {
          const target = scrollParentOf(anchor.current);
          const top = target?.scrollTop ?? window.scrollY;
          setVisible(top > SHOW_AFTER_PX);
        };
        read2();
        document.addEventListener("scroll", read2, { capture: true, passive: true });
        window.addEventListener("resize", read2);
        return () => {
          document.removeEventListener("scroll", read2, { capture: true });
          window.removeEventListener("resize", read2);
        };
      }, []);
      const scrollUp = () => {
        const target = scrollParentOf(anchor.current);
        if (target !== null) target.scrollTo({ top: 0, behavior: "smooth" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      };
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dshso-market__to-top", ref: anchor, children: visible && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "button",
        {
          type: "button",
          className: "dshso-market__to-top-button",
          onClick: scrollUp,
          title: t("backToTop"),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconArrowUp, { size: 14, strokeWidth: 2 }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("backToTop") })
          ]
        }
      ) });
    }

    // src/plugin/author-page.tsx
    var import_react11 = require("react");

    // src/plugin/market-ui.tsx
    var import_react10 = require("react");

    // src/plugin/plugin-version.ts
    var SEMVER = /v?(\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?)/;
    var UNKNOWN = { kind: "unknown", value: null, ref: null };
    var FLOATING = { kind: "floating", value: null, ref: null };
    function versionInSpec(spec) {
      if (typeof spec !== "string") return null;
      const raw = spec.trim();
      if (raw === "") return null;
      const command = /(?:^|\s)add\s+(\S+)\s*$/.exec(raw);
      const text = command === null ? raw : command[1];
      const git = /^github:([^#]+)(?:#(.+))?$/i.exec(text);
      if (git !== null) {
        const ref = git[2] === void 0 ? "" : git[2].trim();
        if (ref === "") return FLOATING;
        const match2 = SEMVER.exec(ref);
        return match2 === null ? { kind: "floating", value: null, ref } : { kind: "pinned", value: match2[1], ref };
      }
      if (/^(?:link|file|https?|git\+|ssh):/i.test(text) || text.startsWith(".") || text.startsWith("/")) return null;
      const at = text.lastIndexOf("@");
      if (at <= 0) return FLOATING;
      const tail = text.slice(at + 1).trim();
      const match = SEMVER.exec(tail);
      if (match !== null) return { kind: "pinned", value: match[1], ref: null };
      return FLOATING;
    }
    function installedVersionOf(state) {
      const candidate = state.status === "installed" ? state.version ?? state.bundle.version : state.status === "installed-unmanaged" ? state.bundle.version : state.status === "installed-plain" ? state.version : void 0;
      return typeof candidate === "string" && candidate !== "" ? candidate.replace(/^v/, "") : null;
    }
    function testedVersionOf(records) {
      for (const record of newestFirst(records ?? [])) {
        const version = pluginVersionOf(record);
        if (version !== null) return version.replace(/^v/, "");
      }
      return null;
    }
    function resolvePluginVersion(input) {
      const installed = typeof input.installed === "string" ? input.installed.replace(/^v/, "") : "";
      if (installed !== "") return { kind: "installed", value: installed, ref: null };
      const fromSpec = versionInSpec(input.spec) ?? versionInSpec(input.command);
      if (fromSpec !== null) return fromSpec;
      const tested = testedVersionOf(input.records);
      if (tested !== null) return { kind: "tested", value: tested, ref: null };
      return UNKNOWN;
    }

    // src/plugin/badges.tsx
    var import_react9 = require("react");

    // src/plugin/blurb.ts
    var HAN_SOURCE = "[\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff]";
    var HAN_RE = new RegExp(HAN_SOURCE, "g");
    function blurbOf(entry) {
      const summary = entry.summary;
      if (summary !== null && summary !== void 0 && typeof summary.text === "string") {
        const text = summary.text.trim();
        if (text !== "") return { text, ai: true };
      }
      return { text: typeof entry.description === "string" ? entry.description : "", ai: false };
    }
    function editorialReasonOf(entry) {
      const reason = entry.editorial?.reason;
      return typeof reason === "string" ? reason.trim() : "";
    }
    function sentencesOf(text, minLength = 6) {
      return text.split(new RegExp(`(?<=[。！？!?])|(?<=\\.)\\s+(?=[A-Z0-9"“'])`)).map((part) => part.trim()).filter((part) => part.length >= minLength);
    }

    // src/plugin/badges.tsx
    var import_jsx_runtime6 = require("react/jsx-runtime");
    function AiSummaryTag() {
      const hint = t("aiSummaryHint");
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsm-ai-tag", title: hint, "aria-label": hint, children: t("aiSummaryTag") });
    }
    function EditorialTag() {
      const hint = t("editorialHint");
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsm-ai-tag dsm-ai-tag--pick", title: hint, "aria-label": hint, children: t("editorialTag") });
    }
    function VersionTag({ version, className }) {
      if (version.kind === "unknown") return null;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className, title: versionDetail(version), children: versionLabel(version) });
    }
    function hueOf(seed) {
      let hash = 0;
      for (let index = 0; index < seed.length; index += 1) {
        hash = hash * 31 + seed.charCodeAt(index) | 0;
      }
      return Math.abs(hash) % 360;
    }
    function glyphOf(name, alias) {
      const source = (name !== "" ? name : alias.split("/").pop() ?? alias).trim();
      if (source === "") return "?";
      const first = Array.from(source)[0] ?? "?";
      return /[a-z]/i.test(first) ? first.toUpperCase() : first;
    }
    function PluginAvatar({
      id,
      name,
      alias,
      owner,
      size = 40
    }) {
      const [failed, setFailed] = (0, import_react9.useState)(false);
      const [loaded, setLoaded] = (0, import_react9.useState)(false);
      const radius = Math.round(size * 0.26);
      if (owner === null || failed) {
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(PluginTile, { id, name, alias, size });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "span",
        {
          className: "dsh-market-next__avatar",
          "aria-hidden": "true",
          style: { width: size, height: size, borderRadius: radius },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(PluginTile, { id, name, alias, size }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "img",
              {
                className: `dsh-market-next__avatar-img${loaded ? " is-loaded" : ""}`,
                src: `https://github.com/${encodeURIComponent(owner)}.png?size=${size * 2}`,
                alt: "",
                loading: "lazy",
                decoding: "async",
                referrerPolicy: "no-referrer",
                width: size,
                height: size,
                style: { borderRadius: radius },
                onLoad: () => setLoaded(true),
                onError: () => setFailed(true)
              }
            )
          ]
        }
      );
    }
    function PluginTile({ id, name, alias, size = 40 }) {
      const hue = hueOf(id);
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "span",
        {
          className: "dsh-market-next__tile",
          "aria-hidden": "true",
          style: {
            width: size,
            height: size,
            borderRadius: Math.round(size * 0.26),
            background: `hsl(${hue} 72% 52% / 0.16)`,
            color: `hsl(${hue} 62% 42%)`,
            fontSize: Math.round(size * 0.44)
          },
          children: glyphOf(name, alias)
        }
      );
    }
    function ToggleSwitch({
      checked,
      label,
      title,
      disabled = false,
      onChange
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "button",
        {
          type: "button",
          className: `dsh-market-next__switch${checked ? " dsh-market-next__switch--on" : ""}`,
          role: "switch",
          "aria-checked": checked,
          "aria-label": label,
          title,
          disabled,
          onClick: () => onChange(!checked),
          children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "dsh-market-next__switch-knob" })
        }
      );
    }

    // src/plugin/market-ui.tsx
    var import_jsx_runtime7 = require("react/jsx-runtime");
    var LICENCE_MARK = "⁣";
    var SORT_CHOICES = [
      { id: "quality", key: "recommended" },
      { id: "stars", key: "mostStars" },
      { id: "relevance", key: "bestMatch" },
      { id: "name", key: "az" },
      { id: "level", key: "verified" }
    ];
    function subtitleOf(entry) {
      const owner = entry.author ?? entry.avatarOwner ?? "";
      const domain = entry.domain === null ? "" : domainLabel(entry.domain);
      return [owner, domain].filter((part) => part !== "").join(" · ");
    }
    function nameOf(entry) {
      return entry.displayName || entry.name || entry.alias;
    }
    function isEcosystem(entry) {
      return entry.kind === "ecosystem-app" || entry.kind === "ecosystem-plugin" || /ecosystem/i.test(entry.levelLabel);
    }
    function ecosystemHint(entry) {
      return entry.kind === "ecosystem-app" ? t("ecosystemAppHint") : t("ecosystemPluginHint");
    }
    function MarketRail({
      active,
      onNavigate,
      collapsed,
      onToggle,
      installedCount,
      updateCount,
      favoriteCount,
      domains,
      activeDomain,
      onDomain,
      total,
      generatedAt,
      entryCount,
      spdx,
      accountName,
      accountSub
    }) {
      const workbenchCount = domains.find((domain) => String(domain.id) === WORKBENCH_DOMAIN)?.count ?? null;
      const destinations = [
        { key: "discover", label: t("navDiscover"), icon: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconCompass, { size: 18, strokeWidth: 1.5 }) },
        { key: "workbench", label: t("navWorkbench"), icon: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconWorkbench, { size: 18, strokeWidth: 1.5 }), count: workbenchCount },
        { key: "rank", label: t("navRank"), icon: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconChart, { size: 18, strokeWidth: 1.5 }) },
        { key: "installed", label: t("navInstalled"), icon: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconGrid, { size: 18, strokeWidth: 1.5 }), count: installedCount },
        { key: "updates", label: t("navUpdates"), icon: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconRefresh, { size: 18, strokeWidth: 1.5 }), count: updateCount },
        { key: "favorites", label: t("navFavorites"), icon: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconHeart, { className: "dsm-nav-heart", size: 18, strokeWidth: 1.5 }), count: favoriteCount },
        { key: "account", label: t("navAccount"), icon: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconUser, { size: 18, strokeWidth: 1.5 }) }
      ];
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("aside", { className: "dsm-side", "aria-label": t("panelLabel"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-brand", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-brand-mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconBrandMark, { size: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-brand-text", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-brand-name", children: "DSH.SO" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-brand-sub", children: t("brandSub") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "button",
            {
              type: "button",
              className: "dsm-rail-toggle",
              onClick: onToggle,
              "aria-expanded": !collapsed,
              title: collapsed ? t("railExpand") : t("railCollapse"),
              "aria-label": collapsed ? t("railExpand") : t("railCollapse"),
              children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "svg",
                {
                  width: "16",
                  height: "16",
                  viewBox: "0 0 20 20",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "3.2", y: "4.2", width: "13.6", height: "11.6", rx: "2.4" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M7.7 4.4v11.2" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "4.6", y: "5.7", width: "1.9", height: "8.6", rx: ".95", fill: "currentColor", fillOpacity: ".22", stroke: "none" })
                  ]
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("nav", { className: "dsm-nav", "aria-label": t("tabsLabel"), children: destinations.map((item) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          "button",
          {
            type: "button",
            className: `dsm-nav-item${active === item.key ? " is-active" : ""}`,
            "aria-current": active === item.key ? "page" : void 0,
            onClick: () => onNavigate(item.key),
            children: [
              item.icon,
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-nav-label", children: item.label }),
              typeof item.count === "number" && item.count > 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-count", children: compact(item.count) })
            ]
          },
          item.key
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-side-scroll", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-cat-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("capabilityCategories") }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("categoryCount", { n: domains.length }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-cats", role: "group", "aria-label": t("domain"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "button",
              {
                type: "button",
                className: `dsm-cat${activeDomain === null ? " is-active" : ""}`,
                "aria-pressed": activeDomain === null,
                onClick: () => onDomain(null),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-nav-label", children: t("allPlugins") }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-count", children: compact(total) })
                ]
              }
            ),
            domains.map((domain) => {
              const id = String(domain.id);
              const current3 = activeDomain === id;
              return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "button",
                {
                  type: "button",
                  className: `dsm-cat${current3 ? " is-active" : ""}`,
                  "aria-pressed": current3,
                  title: t("pluginCount", { n: domain.count.toLocaleString() }),
                  onClick: () => onDomain(current3 ? null : id),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-nav-label", children: id === "" ? t("uncategorized") : domainLabel(id) }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-count", children: compact(domain.count) })
                  ]
                },
                id
              );
            })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-side-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-index-line", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("indexDate") }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-mono", children: generatedAt === null ? "—" : formatDate(generatedAt) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-index-line dsm-index-line--credit", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("railRegistrySub", {
            n: entryCount === null ? "—" : compact(entryCount),
            licence: licenceNameOf(spdx)
          }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "button",
            {
              type: "button",
              className: "dsm-account" + (active === "account" ? " is-active" : ""),
              onClick: () => onNavigate("account"),
              "aria-current": active === "account" ? "page" : void 0,
              title: t("navAccountHint"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-avatar", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconUser, { size: 14, strokeWidth: 1.6 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-acc-copy", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-acc-name", children: accountName }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-acc-plan", children: accountSub })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconArrowRight, { size: 12, strokeWidth: 1.5 })
              ]
            }
          )
        ] })
      ] });
    }
    function DataCredit({
      attribution,
      spdx
    }) {
      const licence = licenceIdOf(spdx);
      const [before, after = ""] = t("dataFrom", {
        attribution: attribution ?? t("dataAttribution"),
        spdx: LICENCE_MARK
      }).split(LICENCE_MARK);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        before,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "a",
          {
            className: "dsh-market-next__licence",
            href: licenceUrlOf(licence),
            target: "_blank",
            rel: "noopener noreferrer license",
            title: t("dataLicenseHint", { spdx: licence }),
            children: licence
          }
        ),
        after
      ] });
    }
    function MarketMobileNav({
      active,
      onNavigate
    }) {
      const items = [
        { key: "discover", label: t("navDiscover") },
        { key: "workbench", label: t("navWorkbench") },
        { key: "rank", label: t("navRank") },
        { key: "installed", label: t("navInstalled") },
        { key: "updates", label: t("navUpdates") },
        { key: "favorites", label: t("navFavorites") },
        { key: "account", label: t("navAccount") }
      ];
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("nav", { className: "dsm-mobile-nav", "aria-label": t("tabsLabel"), children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "button",
        {
          type: "button",
          className: "dsm-mobile-nav-item" + (active === item.key ? " is-active" : ""),
          "aria-current": active === item.key ? "page" : void 0,
          onClick: () => onNavigate(item.key),
          children: item.label
        },
        item.key
      )) });
    }
    function MarketTopBar({
      value,
      placeholder,
      onChange,
      onAdd,
      onSettings,
      onHome,
      publishHref,
      mobileNav,
      themeMode,
      onCycleTheme,
      language,
      onToggleLanguage,
      selfVersion,
      onUpdateSelf,
      children
    }) {
      const input = (0, import_react10.useRef)(null);
      (0, import_react10.useEffect)(() => {
        const onKey = (event) => {
          if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
          const node = input.current;
          if (node === null) return;
          event.preventDefault();
          node.focus();
          node.select();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
      }, []);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("header", { className: "dsm-topbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-topbar-inner", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "dsm-mobile-brand", onClick: onHome, children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-brand-mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M6 4h6.5a8 8 0 0 1 0 16H6V4Z", stroke: "currentColor", strokeWidth: "2" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M10.5 9h2a3 3 0 0 1 0 6h-2V9Z", fill: "currentColor", fillOpacity: ".55" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "DSH.SO" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-search" + (value !== "" ? " has-value" : ""), children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconSearch, { size: 16, strokeWidth: 1.7 }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                ref: input,
                type: "search",
                value,
                placeholder,
                "aria-label": placeholder,
                onChange: (event) => onChange(event.target.value)
              }
            ),
            value !== "" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-search-clear",
                onClick: () => {
                  onChange("");
                  input.current?.focus();
                },
                title: t("clearSearch"),
                "aria-label": t("clearSearch"),
                children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconClose, { size: 12, strokeWidth: 1.6 })
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("kbd", { className: "dsm-kbd", children: "Ctrl K" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-top-actions", children: [
            children,
            selfVersion !== null && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "button",
              {
                type: "button",
                className: "dsm-update-alert",
                onClick: onUpdateSelf,
                title: t("updateReminderTitle", { version: selfVersion }),
                "aria-label": t("updateReminderTitle", { version: selfVersion }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconArrowUp, { size: 13, strokeWidth: 2.4 }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-update-alert-label", children: t("updateReminderLabel") }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-update-alert-version", children: [
                    "v",
                    selfVersion
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-iconbtn",
                onClick: onToggleLanguage,
                title: t("languageToggle", { lang: t(language === "zh" ? "languageNameEn" : "languageNameZh") }),
                "aria-label": t("languageToggle", { lang: t(language === "zh" ? "languageNameEn" : "languageNameZh") }),
                children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconLanguages, { size: 18, strokeWidth: 1.5 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-iconbtn",
                onClick: onCycleTheme,
                title: t("themeToggleTitle", { mode: t(themeModeKey(themeMode)) }),
                "aria-label": t("themeToggleTitle", { mode: t(themeModeKey(themeMode)) }),
                children: themeMode === "light" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconSun, { size: 18, strokeWidth: 1.5 }) : themeMode === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconMoon, { size: 18, strokeWidth: 1.5 }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconMonitor, { size: 18, strokeWidth: 1.5 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "dsm-iconbtn", onClick: onAdd, title: t("addPlugin"), "aria-label": t("addPlugin"), children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconPlus, { size: 18, strokeWidth: 1.7 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "button",
              {
                type: "button",
                className: "dsm-iconbtn",
                onClick: onSettings,
                title: t("installSettings"),
                "aria-label": t("installSettings"),
                children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconSettings, { size: 18, strokeWidth: 1.5 })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("a", { className: "dsm-btn dsm-btn--publish", href: publishHref, target: "_blank", rel: "noopener noreferrer", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconPlus, { size: 14, strokeWidth: 1.6 }),
              t("publishPlugin")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "a",
              {
                className: "dsm-btn dsm-btn--star",
                href: MARKET_REPOSITORY,
                target: "_blank",
                rel: "noopener noreferrer",
                title: t("starTitle"),
                "aria-label": t("starTitle"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconStar, { size: 14, strokeWidth: 1.7 }),
                  t("starLabel")
                ]
              }
            )
          ] })
        ] }),
        mobileNav
      ] });
    }
    function ListHeader({
      title,
      meta,
      flush = false,
      children
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-list-head" + (flush ? " is-flush" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "dsm-list-title", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "dsm-list-meta", children: meta })
        ] }),
        children !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-list-tools", children })
      ] });
    }
    function SortSelect({ value, onChange }) {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("label", { className: "dsm-sort", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("sortLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-select", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("select", { value, onChange: (event) => onChange(event.target.value), "aria-label": t("sortBy"), children: SORT_CHOICES.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: choice.id, children: t(choice.key) }, choice.id)) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconChevronDown, { size: 13, strokeWidth: 1.8 })
        ] })
      ] });
    }
    function VerifiedBadge({ entry, runtimeVersion }) {
      if (entry.level < 1) {
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-badge", children: t("levelUnrated") });
      }
      const text = levelLabel(entry.level, entry.levelLabel);
      if (isEcosystem(entry)) {
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-badge dsm-badge--eco", title: ecosystemHint(entry), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconPackage, { size: 10, strokeWidth: 1.8 }),
          `L${entry.level} · ${text}`
        ] });
      }
      const scope = scopeOf(entry.dshRecords, runtimeVersion);
      const caveat = scope.state === "historical" ? { tone: "", text: t("scopeUntested") } : scope.state === "current-failed" ? { tone: "dsm-badge--danger", text: t("scopeCurrentFailed") } : scope.state === "never" ? { tone: "dsm-badge--danger", text: t("scopeNever") } : null;
      const title = `${t("verification")}：${entry.levelLabel} · ${scopeDetail(scope, runtimeVersion)}`;
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: `dsm-badge${entry.level >= 4 ? " dsm-badge--ok" : ""}`, title, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconCheck, { size: 10, strokeWidth: 2.4 }),
          `L${entry.level} ${text}`
        ] }),
        caveat !== null && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: `dsm-badge${caveat.tone === "" ? "" : ` ${caveat.tone}`}`, title, children: caveat.text })
      ] });
    }
    function RiskBadgeV2({ risk, status }) {
      if (risk === "unknown" || risk === "" || status === "pending") {
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-badge", title: t("riskPendingHint"), children: t("riskPending") });
      }
      const tone = risk === "critical" || risk === "high" ? "dsm-badge--danger" : risk === "medium" ? "dsm-badge--warn" : "";
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: `dsm-badge ${tone}`.trim(), title: t("risk") + "：" + riskLabel(risk), children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-dot" }),
        riskLabel(risk)
      ] });
    }
    function HeroRisk({ risk, status }) {
      if (risk === "unknown" || risk === "" || status === "pending") {
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-hero-risk is-pending", title: t("riskPendingHint"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-dot" }),
          t("riskPending")
        ] });
      }
      const tone = risk === "critical" || risk === "high" ? "is-bad" : risk === "medium" ? "is-warn" : "is-low";
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: `dsm-hero-risk ${tone}`, title: t("risk") + "：" + riskLabel(risk), children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-dot" }),
        riskLabel(risk)
      ] });
    }
    function UpdateBadge({ version }) {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-badge dsm-badge--update", title: t("updateAvailableHint", { version }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconClock, { size: 10, strokeWidth: 2 }),
        t("updateAvailable", { version })
      ] });
    }
    function Stats({
      entry,
      downloads,
      hero = false
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-stat", title: t("starsLabel", { n: entry.stars }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconStar, { size: hero ? 12 : 12, strokeWidth: 1.3 }),
          compact(entry.stars)
        ] }),
        downloads !== null && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-stat", title: t("totalDownloadsLabel", { n: downloads }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconDownload, { size: 12, strokeWidth: 1.5 }),
          compact(downloads),
          hero ? ` ${t("downloadsShort")}` : ""
        ] })
      ] });
    }
    function HeroGraphic() {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("svg", { className: "dsm-hero-graphic", viewBox: "0 0 340 230", fill: "none", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M6 168c34-6 52-26 76-52 20-22 40-30 72-14 38 19 52 4 78-22 20-20 44-28 70-22", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M96 214c10-30 34-44 62-50 34-8 50-24 56-52 5-24 18-38 40-44", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("path", { d: "M206 150v34", stroke: "currentColor", strokeWidth: "1.2", strokeDasharray: "3 4" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "58", y: "128", width: "54", height: "52", rx: "10", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "170", y: "92", width: "58", height: "56", rx: "10", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "206", y: "182", width: "48", height: "42", rx: "9", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("rect", { x: "282", y: "118", width: "46", height: "40", rx: "9", stroke: "currentColor", strokeWidth: "1.2" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("circle", { cx: "82", cy: "152", r: "3", fill: "currentColor", opacity: "0.85" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("circle", { cx: "198", cy: "118", r: "3", fill: "currentColor", opacity: "0.85" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("circle", { cx: "256", cy: "204", r: "3", fill: "currentColor", opacity: "0.85" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("circle", { cx: "305", cy: "138", r: "3", fill: "currentColor", opacity: "0.85" })
      ] });
    }
    function FeatureHero({
      entry,
      state,
      latest,
      onOpen,
      onInstall,
      onUpdate
    }) {
      const installed = state.status !== "not-installed";
      const pluginVersion = resolvePluginVersion({
        installed: installedVersionOf(state),
        spec: entry.installSpec,
        records: entry.dshRecords
      });
      const version = pluginVersion.value;
      const update = installed && latest !== null && latest !== version ? latest : null;
      const name = nameOf(entry);
      const author = entry.author ?? entry.avatarOwner ?? "";
      const blurb = blurbOf(entry);
      const editorial = editorialReasonOf(entry);
      const copy = editorial === "" ? blurb.text : editorial;
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "dsm-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(HeroGraphic, {}),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-hero-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-hero-eyebrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-dot" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("featuredEyebrow", { domain: entry.domain === null ? t("allPlugins") : domainLabel(entry.domain) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(VersionTag, { version: pluginVersion, className: "dsm-hero-ver" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h1", { className: "dsm-hero-title", children: t("heroHeadline") }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-hero-plugin", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(PluginAvatar, { id: entry.id, name: entry.name, alias: entry.alias, owner: entry.avatarOwner, size: 34 }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-hero-plugin-name", children: name }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-hero-plugin-by", children: t("byAuthor", { name: author === "" ? "dsh.so" : author }) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "dsm-hero-desc", children: [
            editorial === "" ? blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AiSummaryTag, {}) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(EditorialTag, {}),
            copy === "" ? t("noDescription") : copy
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-hero-stats", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Stats, { entry, downloads: entry.downloadsTotal, hero: true }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(HeroRisk, { risk: entry.riskLevel, status: entry.securityStatus }),
            entry.level >= 1 && (isEcosystem(entry) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-stat dsm-stat--eco", title: ecosystemHint(entry), children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconPackage, { size: 12, strokeWidth: 1.8 }),
              `L${entry.level} · ${levelLabel(entry.level, entry.levelLabel)}`
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-stat dsm-stat--ok", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconCheck, { size: 13, strokeWidth: 2.4 }),
              `L${entry.level} ${levelLabel(entry.level, entry.levelLabel)}`
            ] }))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-hero-actions", children: [
            update !== null ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--light", onClick: onUpdate, children: t("update") }) : installed ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-btn dsm-btn--installed", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconCheck, { size: 13, strokeWidth: 2.2 }),
              t("installedBadge")
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "dsm-btn dsm-btn--light", onClick: onInstall, disabled: entry.installSpec === null, children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconPlus, { size: 14, strokeWidth: 2.2 }),
              t("install")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--outline", onClick: onOpen, children: t("viewDetails") })
          ] })
        ] })
      ] });
    }
    function FeatureSpot({
      entry,
      state,
      latest,
      onOpen,
      onInstall,
      onUpdate,
      runtimeVersion
    }) {
      const installed = state.status !== "not-installed";
      const pluginVersion = resolvePluginVersion({
        installed: installedVersionOf(state),
        spec: entry.installSpec,
        records: entry.dshRecords
      });
      const version = pluginVersion.value;
      const update = installed && latest !== null && latest !== version ? latest : null;
      const name = nameOf(entry);
      const blurb = blurbOf(entry);
      const editorial = editorialReasonOf(entry);
      const copy = editorial === "" ? blurb.text : editorial;
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        "article",
        {
          className: "dsm-spot",
          role: "button",
          tabIndex: 0,
          onClick: onOpen,
          onKeyDown: (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            onOpen();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-spot-top", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(PluginAvatar, { id: entry.id, name: entry.name, alias: entry.alias, owner: entry.avatarOwner, size: 34 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-spot-id", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { className: "dsm-spot-name", children: name }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-spot-sub", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-spot-sub-text", title: subtitleOf(entry), children: subtitleOf(entry) }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(VersionTag, { version: pluginVersion, className: "dsm-spot-ver" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "dsm-spot-desc", children: [
              editorial === "" ? blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AiSummaryTag, {}) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(EditorialTag, {}),
              copy === "" ? t("noDescription") : copy
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-spot-foot", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(VerifiedBadge, { entry, runtimeVersion }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(RiskBadgeV2, { risk: entry.riskLevel, status: entry.securityStatus }),
              entry.downloadsTotal !== null && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-spot-count", title: t("totalDownloadsLabel", { n: entry.downloadsTotal }), children: t("downloadsCount", { n: compact(entry.downloadsTotal) }) }),
              update !== null ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsm-btn dsm-btn--update",
                  onClick: (event) => {
                    event.stopPropagation();
                    onUpdate();
                  },
                  children: t("update")
                }
              ) : installed ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-btn dsm-btn--installed", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconCheck, { size: 12, strokeWidth: 2.2 }),
                t("installedBadge")
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsm-btn dsm-btn--black",
                  onClick: (event) => {
                    event.stopPropagation();
                    onInstall();
                  },
                  disabled: entry.installSpec === null,
                  title: entry.installSpec === null ? t("notInstallable") : t("installAction", { name }),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconPlus, { size: 13, strokeWidth: 2.2 }),
                    t("install")
                  ]
                }
              )
            ] })
          ]
        }
      );
    }
    function MarketCard({
      entry,
      state,
      latest,
      favorite,
      onOpen,
      onToggleFavorite,
      onInstall,
      onUpdate,
      runtimeVersion
    }) {
      const name = nameOf(entry);
      const installed = state.status !== "not-installed";
      const pluginVersion = resolvePluginVersion({
        installed: installedVersionOf(state),
        spec: entry.installSpec,
        records: entry.dshRecords
      });
      const version = pluginVersion.value;
      const update = installed && latest !== null && latest !== version ? latest : null;
      const installable = entry.installSpec !== null;
      const blurb = blurbOf(entry);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        "article",
        {
          className: "dsm-card",
          role: "button",
          tabIndex: 0,
          onClick: onOpen,
          onKeyDown: (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            onOpen();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-card-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(PluginAvatar, { id: entry.id, name: entry.name, alias: entry.alias, owner: entry.avatarOwner, size: 42 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-card-id", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-card-title-row", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { className: "dsm-card-name", title: name, children: name }),
                  isEcosystem(entry) && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-eco-tag", title: ecosystemHint(entry), children: t("ecosystemTag") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-card-sub", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-card-sub-text", title: subtitleOf(entry), children: subtitleOf(entry) }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(VersionTag, { version: pluginVersion, className: "dsm-card-ver" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "button",
                {
                  type: "button",
                  className: `dsm-fav${favorite ? " is-on" : ""}`,
                  "aria-pressed": favorite,
                  "aria-label": favorite ? t("unfavoriteAction", { name }) : t("favoriteAction", { name }),
                  title: favorite ? t("unfavoriteAction", { name }) : t("favoriteAction", { name }),
                  onClick: (event) => {
                    event.stopPropagation();
                    onToggleFavorite();
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconHeart, { size: 16, strokeWidth: 1.6 })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "dsm-card-desc", children: [
              blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AiSummaryTag, {}),
              blurb.text === "" ? t("noDescription") : blurb.text
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-card-stats", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Stats, { entry, downloads: entry.downloadsTotal }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-card-badges", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(VerifiedBadge, { entry, runtimeVersion }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(RiskBadgeV2, { risk: entry.riskLevel, status: entry.securityStatus }),
              update !== null && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(UpdateBadge, { version: update }),
              entry.healthStatus === "deleted" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-badge dsm-badge--danger", children: t("healthDeleted") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-card-foot", children: [
              update !== null ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsm-btn dsm-btn--update",
                  onClick: (event) => {
                    event.stopPropagation();
                    onUpdate();
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconRefresh, { size: 12, strokeWidth: 2.2 }),
                    t("update")
                  ]
                }
              ) : !installed && installable ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsm-btn dsm-btn--black",
                  title: t("installAction", { name }),
                  onClick: (event) => {
                    event.stopPropagation();
                    onInstall();
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconPlus, { size: 13, strokeWidth: 2.2 }),
                    t("install")
                  ]
                }
              ) : installed ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-btn dsm-btn--installed", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconCheck, { size: 12, strokeWidth: 2.2 }),
                t("installedBadge")
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-muted", children: t("notInstallable") }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dsm-detail", children: [
                t("details"),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconExternal, { size: 11, strokeWidth: 1.6 })
              ] })
            ] })
          ]
        }
      );
    }
    function SkeletonMarketCard() {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("article", { className: "dsm-card", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-card-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-skel dsm-skel-tile" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-card-id", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "52%" } }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "34%", marginTop: 8, height: 8 } })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { marginTop: 16 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "100%" } }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "72%", marginTop: 8 } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { marginTop: 16 }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "46%", height: 9 } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { marginTop: 14, display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel", style: { width: 74, height: 24 } }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel", style: { width: 58, height: 24 } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-card-foot", style: { marginTop: "auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel", style: { width: 74, height: 32 } }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel", style: { width: 52, height: 12 } })
        ] })
      ] });
    }
    function UpdatesView({
      items,
      checking,
      checked,
      error,
      onCheck,
      onUpdate,
      working
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-view-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "dsm-list-title", children: t("updatesTitle") }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "dsm-list-meta", children: t("updatesSubtitle") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-view-head-actions", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: "dsm-btn dsm-btn--black", onClick: onCheck, disabled: checking, children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconRefresh, { size: 13, strokeWidth: 1.8 }),
            checking ? t("checkingUpdates") : t("checkUpdates")
          ] }) })
        ] }),
        error !== null && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "dsm-muted", children: t("updatesFailed", { msg: error }) }),
        checking && items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-updates", children: Array.from({ length: 3 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-update-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "dsm-skel", style: { width: 36, height: 36, borderRadius: 9 } }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-update-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "38%" } }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-skel dsm-skel-line", style: { width: "24%", marginTop: 8, height: 8 } })
          ] })
        ] }, index)) }),
        !checking && items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-empty", style: { marginTop: 18 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "dsm-empty-title", children: checked ? t("updatesEmptyTitle") : t("updatesUncheckedTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "dsm-empty-text", children: checked ? t("updatesEmptyText") : t("updatesUncheckedText") })
        ] }),
        items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-updates", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-update-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(PluginTile, { id: item.name, name: item.name, alias: item.name, size: 36 }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-update-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-update-name", title: item.name, children: item.name }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dsm-update-versions", children: [
              "v",
              item.installed,
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { "aria-hidden": "true", children: "→" }),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("b", { children: [
                "v",
                item.latest
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "dsm-update-actions", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "button",
            {
              type: "button",
              className: "dsm-btn dsm-btn--update",
              disabled: working !== null,
              onClick: () => onUpdate(item),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconRefresh, { size: 12, strokeWidth: 2.2 }),
                working === item.name ? t("working") : t("update")
              ]
            }
          ) })
        ] }, item.name)) })
      ] });
    }

    // src/plugin/author-page.tsx
    var import_jsx_runtime8 = require("react/jsx-runtime");
    function AuthorPage({
      author,
      stateFor,
      latestFor,
      isFavorite,
      onToggleFavorite,
      onOpenEntry,
      onInstall,
      onUpdate,
      onBack,
      generatedAt,
      attribution,
      spdx
    }) {
      const [entries, setEntries] = (0, import_react11.useState)([]);
      const [loading, setLoading] = (0, import_react11.useState)(true);
      const [error, setError] = (0, import_react11.useState)(null);
      const [nonce, setNonce] = (0, import_react11.useState)(0);
      const [filter, setFilter] = (0, import_react11.useState)("all");
      const [sort, setSort] = (0, import_react11.useState)("quality");
      const [copied, setCopied] = (0, import_react11.useState)(false);
      const lang = useLang();
      (0, import_react11.useEffect)(() => {
        setFilter("all");
        setSort("quality");
      }, [author]);
      (0, import_react11.useEffect)(() => {
        let cancelled = false;
        const controller = new AbortController();
        setLoading(true);
        setError(null);
        setEntries([]);
        apiGet(
          "/search",
          { author, limit: "200", sort: "quality" },
          { signal: controller.signal }
        ).then((data) => {
          if (cancelled) return;
          setEntries(data.entries);
          setLoading(false);
        }).catch((failure) => {
          if (cancelled || isAbort(failure)) return;
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [author, nonce, lang]);
      const order = (0, import_react11.useMemo)(() => {
        const map = /* @__PURE__ */ new Map();
        entries.forEach((entry, index) => map.set(entry.id, index));
        return map;
      }, [entries]);
      const counts = (0, import_react11.useMemo)(() => {
        const eco = entries.filter((entry) => isEcosystem(entry)).length;
        return { eco, normal: entries.length - eco, all: entries.length };
      }, [entries]);
      const stats = (0, import_react11.useMemo)(() => {
        let stars = 0;
        let downloads = 0;
        let l4 = 0;
        const domains = /* @__PURE__ */ new Set();
        for (const entry of entries) {
          stars += entry.stars;
          if (entry.downloadsTotal !== null) downloads += entry.downloadsTotal;
          if (entry.level >= 4) l4 += 1;
          if (entry.domain !== null && entry.domain !== "") domains.add(entry.domain);
        }
        return { stars, downloads, l4, domains: domains.size };
      }, [entries]);
      const visible = (0, import_react11.useMemo)(() => {
        const list = entries.filter((entry) => {
          if (filter === "all") return true;
          return filter === "eco" ? isEcosystem(entry) : !isEcosystem(entry);
        });
        if (sort === "stars") list.sort((a, b) => b.stars - a.stars);
        else if (sort === "name") {
          list.sort((a, b) => (a.displayName || a.name).localeCompare(b.displayName || b.name));
        } else {
          list.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
        }
        return list;
      }, [entries, filter, order, sort]);
      const handle = author.startsWith("@") ? author : `@${author}`;
      const cover = (author.replace(/^@/, "").slice(0, 1) || "?").toUpperCase();
      const copyLink = () => {
        const done = () => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        };
        try {
          void navigator.clipboard.writeText(window.location.href).then(done, () => void 0);
        } catch {
        }
      };
      const summary = loading ? t("loading") : t("authorPageSummary", {
        n: entries.length,
        stars: compact(stats.stars),
        domains: stats.domains
      });
      const meta = `${counts.eco} ${t("authorEcoCount")} · ${counts.normal} ${t("authorNormalCount")}` + (generatedAt === null ? "" : ` · ${t("indexOf", { date: generatedAt.slice(0, 10) })}`);
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-scroll dsm-author-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-content dsm-author-page", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("nav", { className: "dsm-author-crumbs", "aria-label": t("authorPageBreadcrumb"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "dsm-author-crumb", onClick: onBack, children: t("navDiscover") }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-crumb-sep", "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("authorPageAuthor") }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-crumb-sep", "aria-hidden": "true", children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-crumb-current", children: author })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("header", { className: "dsm-author-hero", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-hero-top", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-avatar", "aria-hidden": "true", children: cover }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-identity", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { className: "dsm-author-name", children: author }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-author-handle", children: handle }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-author-summary", children: summary })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "dsm-author-action", onClick: copyLink, children: copied ? t("copied") : t("copyLink") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "dsm-author-action", onClick: onBack, children: [
                t("backToMarket"),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { "aria-hidden": "true", children: "→" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-metrics", "aria-label": t("authorPageMetrics"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-metric", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-metric-label", children: t("authorPlugins") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("strong", { className: "dsm-author-metric-value", children: loading ? "—" : entries.length }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-metric-sub", children: loading ? "—" : `${counts.eco} ${t("ecosystemShort")} · ${counts.normal} ${t("normalShort")}` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-metric", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-metric-label", children: t("authorStars") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("strong", { className: "dsm-author-metric-value", children: loading ? "—" : compact(stats.stars) }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-metric-sub", children: t("authorStarsSub") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-metric", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-metric-label", children: t("authorDownloads") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("strong", { className: "dsm-author-metric-value", children: loading ? "—" : compact(stats.downloads) }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-metric-sub", children: t("authorDownloadsSub") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-metric", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-metric-label", children: t("authorL4") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("strong", { className: "dsm-author-metric-value", children: loading ? "—" : stats.l4 }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-metric-sub", children: t("authorL4Sub") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "dsm-author-section", "aria-labelledby": "author-plugins-title", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-section-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h2", { className: "dsm-author-section-title", id: "author-plugins-title", children: [
                t("authorPlugins"),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-count", children: loading ? "—" : entries.length })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-author-section-meta", children: meta })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-author-tools", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-author-chips", role: "group", "aria-label": t("authorFilterLabel"), children: [
                ["all", t("authorFilterAll"), counts.all],
                ["normal", t("authorFilterNormal"), counts.normal],
                ["eco", t("authorFilterEco"), counts.eco]
              ].map(([id, label, count]) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
                "button",
                {
                  type: "button",
                  className: `dsm-author-chip${filter === id ? " is-on" : ""}`,
                  "aria-pressed": filter === id,
                  onClick: () => setFilter(id),
                  children: [
                    label,
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dsm-author-chip-count", children: count })
                  ]
                },
                id
              )) }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "dsm-author-sort", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("sortLabel") }),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "dsm-select", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("select", { value: sort, onChange: (event) => setSort(event.target.value), "aria-label": t("sortBy"), children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "quality", children: t("recommended") }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "stars", children: t("mostStars") }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "name", children: t("az") })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(IconChevronDown, { size: 13, strokeWidth: 1.8 })
                ] })
              ] })
            ] })
          ] }),
          error !== null && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dshso-market__notice dshso-market__notice--danger", role: "alert", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("indexReadFailed", { msg: error }) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "dshso-market__button", onClick: () => setNonce((value) => value + 1), children: t("retry") })
          ] }),
          error !== null ? null : loading && entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-grid", "aria-busy": "true", children: Array.from({ length: 6 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SkeletonMarketCard, {}, index)) }) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "dsm-empty", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-empty-title", children: t("authorEmptyTitle") }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "dsm-empty-text", children: t("authorEmptyText") }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--black", onClick: () => setFilter("all"), children: t("clearFilters") })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "dsm-grid", children: visible.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            MarketCard,
            {
              entry,
              state: stateFor(entry),
              latest: latestFor(entry),
              favorite: isFavorite(entry.id),
              onOpen: () => onOpenEntry(entry),
              onToggleFavorite: () => onToggleFavorite(entry.id),
              onInstall: () => onInstall(entry),
              onUpdate: () => onUpdate(entry)
            },
            entry.id
          )) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("footer", { className: "dshso-market__footer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(DataCredit, { attribution, spdx }) }),
          generatedAt !== null && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "dshso-market__muted", children: t("entriesLine", { count: entries.length.toLocaleString(), date: generatedAt.slice(0, 10) }) })
        ] })
      ] }) });
    }

    // src/plugin/detail.tsx
    var import_react12 = require("react");
    var import_jsx_runtime9 = require("react/jsx-runtime");
    var GRADE_OF = {
      low: "A",
      medium: "B",
      high: "C",
      critical: "D"
    };
    var documentMemo = /* @__PURE__ */ new Map();
    var MEMO_LIMIT = 120;
    function rememberDocument(alias, outcome) {
      documentMemo.delete(alias);
      documentMemo.set(alias, outcome);
      while (documentMemo.size > MEMO_LIMIT) {
        const oldest = documentMemo.keys().next();
        if (oldest.done === true) break;
        documentMemo.delete(oldest.value);
      }
    }
    function DetailView({
      entry,
      state,
      onBack,
      onInstall,
      latest,
      onUpdate,
      onUninstall,
      onToggleEnabled,
      onAuthor,
      working,
      runtimeVersion
    }) {
      const [outcome, setOutcome] = (0, import_react12.useState)(null);
      const [confirming, setConfirming] = (0, import_react12.useState)(false);
      const [dshVersion, setDshVersion] = (0, import_react12.useState)(null);
      const [versionMenu, setVersionMenu] = (0, import_react12.useState)(false);
      const versionMenuRef = (0, import_react12.useRef)(null);
      const [copiedCommand, setCopiedCommand] = (0, import_react12.useState)(false);
      (0, import_react12.useEffect)(() => {
        let cancelled = false;
        const controller = new AbortController();
        const signal = controller.signal;
        setOutcome(documentMemo.get(entry.alias) ?? null);
        const load = async () => {
          try {
            const data = await apiGet("/detail", { alias: entry.alias }, { signal });
            if (cancelled) return;
            rememberDocument(entry.alias, data);
            setOutcome(data);
            if (data.stale === true) {
              try {
                const fresh = await apiGet("/detail", { alias: entry.alias, refresh: "1" }, { signal });
                if (cancelled || fresh.stale === true) return;
                rememberDocument(entry.alias, fresh);
                setOutcome(fresh);
              } catch {
              }
            }
          } catch (failure) {
            if (cancelled || isAbort(failure)) return;
          }
        };
        void load();
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [entry.alias]);
      const payload = outcome !== null && outcome.status === "found" ? outcome.payload : null;
      (0, import_react12.useEffect)(() => {
        if (!versionMenu) return void 0;
        const onPointerDown = (event) => {
          const target = event.target;
          if (target instanceof Node && versionMenuRef.current?.contains(target) === true) return;
          setVersionMenu(false);
        };
        const onKeyDown = (event) => {
          if (event.key === "Escape") setVersionMenu(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
          document.removeEventListener("pointerdown", onPointerDown);
          document.removeEventListener("keydown", onKeyDown);
        };
      }, [versionMenu]);
      const installed = state.status !== "not-installed";
      const canInstall = entry.installSpec !== null && !installed;
      const canUninstall = state.status === "installed";
      const canToggle = state.status === "installed" || state.status === "installed-unmanaged";
      const readOnly = state.status !== "installed";
      const running = state.status === "installed" ? state.bundle.enabled : state.status === "installed-plain" ? true : false;
      (0, import_react12.useEffect)(() => {
        setConfirming(false);
      }, [state.status]);
      const records = payload?.verification?.byDshVersion ?? [];
      const dshVersions = records.filter((record) => verificationOutcome(record) !== "unknown");
      const standing = standingOf(entry.level, records, runtimeVersion);
      const scope = standing.scope;
      const pluginVersion = resolvePluginVersion({
        installed: installedVersionOf(state),
        spec: entry.installSpec,
        command: payload?.install?.command ?? entry.install,
        records
      });
      const publishedCommand = (payload?.install?.command ?? entry.install ?? "").trim();
      const installCommand = publishedCommand === "" ? null : publishedCommand;
      const copyCommand = () => {
        const done = () => {
          setCopiedCommand(true);
          window.setTimeout(() => setCopiedCommand(false), 1600);
        };
        try {
          void navigator.clipboard.writeText(installCommand ?? "").then(done, () => void 0);
        } catch {
        }
      };
      const version = pluginVersion.value;
      const update = state.status === "installed" && latest !== null && version !== null && latest !== version && latest !== void 0 ? latest : null;
      const npmTotal = entry.downloadsTotal;
      const riskKnown = entry.riskLevel !== "unknown";
      const grade = riskKnown ? GRADE_OF[entry.riskLevel] ?? "—" : "—";
      const overall = overallVerdict(entry, standing, runtimeVersion);
      const updatedAt = payload?.registry?.updatedAt ?? payload?.health?.lastCommitAt;
      const license = payload?.registry?.license ?? null;
      const blurb = blurbOf(entry);
      const sentences = sentencesOf(blurb.text);
      const verifiedFeatures = (payload?.capability?.verified ?? []).map((item) => typeof item.label === "string" ? item.label.trim() : "").filter((label) => label.length >= 4);
      const features = [.../* @__PURE__ */ new Set([...verifiedFeatures, ...sentences])].slice(0, 4);
      const activeVersion = (dshVersion === null ? void 0 : dshVersions.find((record) => record.version === dshVersion)) ?? scope.current ?? standing.record ?? dshVersions.find((record) => record.current === true) ?? dshVersions[0] ?? null;
      const levelOf = (level) => typeof level === "string" ? level : "—";
      const cell = levelCell(entry, standing);
      const levelHint = levelCellHint(entry, standing, runtimeVersion);
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("header", { className: "dsh-market-next__detail-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-icon", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            PluginAvatar,
            {
              id: entry.id,
              name: entry.displayName || entry.name,
              alias: entry.alias,
              owner: entry.avatarOwner,
              size: 48
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-head-main", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-title-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { className: "dsh-market-next__detail-title", children: entry.displayName || entry.name || entry.alias }),
              entry.source !== null && /^https?:/.test(entry.source) && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "a",
                {
                  className: "dsh-market-next__detail-gh",
                  href: withDshUtm(entry.source),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  title: t("sourceRepo"),
                  "aria-label": t("sourceRepo"),
                  children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("path", { d: "M12 .5C5.73.5.5 5.74.5 12.02c0 5.02 3.25 9.28 7.77 10.79.57.1.78-.25.78-.55v-1.94c-3.16.69-3.83-1.52-3.83-1.52-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.66 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.62 0-1.24.44-2.26 1.17-3.05-.12-.29-.51-1.45.11-3.02 0 0 .95-.31 3.12 1.17a10.8 10.8 0 0 1 5.68 0c2.17-1.48 3.12-1.17 3.12-1.17.62 1.57.23 2.73.11 3.02.73.79 1.17 1.81 1.17 3.05 0 4.37-2.66 5.33-5.19 5.61.41.35.78 1.05.78 2.12v3.14c0 .3.2.66.79.55A11.52 11.52 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5z" }) })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "dsh-market-next__detail-byline", children: [
              entry.author !== null && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__detail-author",
                  title: t("authorPlugins", { name: entry.author }),
                  onClick: () => onAuthor(entry.author),
                  children: entry.author
                }
              ),
              entry.domain !== null && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-dot", "aria-hidden": "true" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: domainLabel(entry.domain) })
              ] }),
              pluginVersion.kind !== "unknown" && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                (entry.author !== null || entry.domain !== null) && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-dot", "aria-hidden": "true" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-ver", title: versionDetail(pluginVersion), children: versionLabel(pluginVersion) })
              ] }),
              updatedAt !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-dot", "aria-hidden": "true" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("updatedOn", { date: formatDate(updatedAt) }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-market-next__detail-close",
              onClick: onBack,
              "aria-label": t("back"),
              title: t("back"),
              children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("path", { d: "M6 6l12 12M18 6 6 18" }) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "dsh-market-next__detail-desc", children: [
            blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AiSummaryTag, {}),
            blurb.text === "" ? t("noDescription") : blurb.text
          ] }),
          blurb.ai && entry.description !== "" && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "dsh-market-next__detail-raw", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-raw-label", children: t("authorOriginal") }),
            entry.description
          ] }),
          entry.healthStatus !== "ok" && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: `dsh-market-next__notice dsh-market-next__notice--${entry.healthStatus === "deleted" ? "danger" : "warn"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("strong", { children: [
              healthLabel(entry.healthStatus),
              "。"
            ] }),
            " ",
            entry.renamedTo !== null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              t("movedTo"),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: withDshUtm(entry.renamedTo), target: "_blank", rel: "noopener noreferrer", children: entry.renamedTo })
            ] }) : entry.healthStatus === "deleted" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_jsx_runtime9.Fragment, { children: t("repoGone") }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_jsx_runtime9.Fragment, { children: t("repoStillWorks") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-factrow", role: "group", "aria-label": t("details"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-fact", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-fact-k", children: t("securityLevel") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-market-next__detail-fact-v", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: riskKnown && entry.riskLevel === "low" ? "is-good" : void 0, children: grade }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: riskKnown ? riskLabel(entry.riskLevel) : t("riskUnknown") })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-fact", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-fact-k", children: t("installLevel") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-market-next__detail-fact-v", title: levelHint, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "span",
                  {
                    className: `dsh-market-next__detail-lvl${cell.tone === "bad" ? " is-bad" : cell.tone === "warn" ? " is-warn" : ""}`,
                    "data-lvl": cell.level,
                    children: cell.level > 0 ? `L${cell.level}` : "—"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: cell.tone === "warn" ? "is-warn" : cell.tone === "bad" ? "is-bad" : void 0, children: cell.label })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-fact", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-fact-k", children: t("installCount") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-market-next__detail-fact-v", title: npmTotal === null ? void 0 : t("npmTotalHint", { n: npmTotal.toLocaleString() }), children: [
                npmTotal === null ? "—" : compact(npmTotal),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconDownload, { size: 13, strokeWidth: 1.5 })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-fact", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-fact-k", children: t("githubStar") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-market-next__detail-fact-v", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-star", "aria-hidden": "true", children: "★" }),
                compact(entry.stars)
              ] })
            ] }),
            entry.author !== null && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__detail-fact-author",
                title: t("authorPlugins", { name: entry.author }),
                onClick: () => onAuthor(entry.author),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-avatar", "aria-hidden": "true", children: entry.author.slice(0, 1).toUpperCase() }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-market-next__detail-author-main", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-author-name", children: entry.author }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-author-k", children: t("author") })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: `dsh-market-next__detail-audit is-${overall.tone}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-audit-grade", "aria-hidden": "true", children: overall.tone === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconCheck, { size: 16, strokeWidth: 2.2 }) : overall.tone === "info" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconInfo, { size: 16, strokeWidth: 2 }) : overall.tone === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-audit-dash", children: "—" }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconWarning, { size: 15, strokeWidth: 1.8 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsh-market-next__detail-audit-title", children: overall.title }),
              overall.detail !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsh-market-next__detail-audit-sub", children: overall.detail })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "a",
              {
                className: "dsh-market-next__detail-audit-when",
                href: withDshUtm(entry.url),
                target: "_blank",
                rel: "noopener noreferrer",
                title: t("openOnDs"),
                children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-market-next__detail-audit-link", children: [
                  t("viewOnDs"),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconExternal, { size: 11, strokeWidth: 1.8 })
                ] })
              }
            )
          ] }),
          features.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "dsh-market-next__detail-label", children: t("capabilities") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "dsh-market-next__detail-caps", children: features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconCheck, { size: 14, strokeWidth: 1.8 }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: feature })
            ] }, feature)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-cmd", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "dsh-market-next__detail-label dsh-market-next__detail-cmd-label", children: t("installCommand") }),
            installCommand !== null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-cmd-row", title: t("installCommandHint"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("code", { className: "dsh-market-next__detail-cmd-code", children: installCommand }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "button",
                  className: `dsh-market-next__detail-cmd-copy${copiedCommand ? " is-done" : ""}`,
                  onClick: copyCommand,
                  title: copiedCommand ? t("copied") : t("copyCommand"),
                  "aria-label": copiedCommand ? t("copied") : t("copyCommand"),
                  children: copiedCommand ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconCheck, { size: 13, strokeWidth: 2.4 }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconCopy, { size: 13, strokeWidth: 1.8 })
                }
              )
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "dsh-market-next__detail-cmd-none", children: t("noInstallCommand") })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("footer", { className: "dsh-market-next__detail-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-src", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: license ?? t("licenseUnknown") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-src-sep", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
              t("dataFromShort"),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { href: withDshUtm(entry.url), target: "_blank", rel: "noopener noreferrer", children: [
                "dsh.so",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconExternal, { size: 11, strokeWidth: 1.8 })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-actions", children: [
            canToggle && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              ToggleSwitch,
              {
                checked: running,
                label: running ? t("disableAction", { name: entry.alias }) : t("enableAction", { name: entry.alias }),
                title: readOnly ? t("managedByConfig") : running ? t("disable") : t("enable"),
                disabled: working || readOnly,
                onChange: (next) => onToggleEnabled(next)
              }
            ),
            canUninstall && (confirming ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__detail-btn dsh-market-next__detail-btn--danger",
                  onClick: () => {
                    setConfirming(false);
                    onUninstall();
                  },
                  disabled: working,
                  children: t("confirmUninstall")
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__detail-btn-ghost",
                  onClick: () => setConfirming(false),
                  disabled: working,
                  children: t("cancel")
                }
              )
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__detail-btn-ghost",
                onClick: () => setConfirming(true),
                disabled: working,
                children: t("uninstall")
              }
            )),
            dshVersions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-vempty", children: t("versionsNoVerified") }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-vdd", ref: versionMenuRef, children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__detail-vbtn",
                  "aria-haspopup": "listbox",
                  "aria-expanded": versionMenu,
                  disabled: dshVersions.length === 0,
                  title: dshVersions.length === 0 ? t("versionsUnavailable") : t("versionsHint"),
                  onClick: () => setVersionMenu((open) => !open),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-vlabel", children: t("installVerification") }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-vmono", children: activeVersion?.version === void 0 || activeVersion.version === null ? "dsh —" : `dsh ${activeVersion.version}` }),
                    activeVersion !== null && verificationOutcome(activeVersion) === "passed" && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-lvl", "data-lvl": levelNumberOf(activeVersion.level) ?? 0, children: levelOf(activeVersion.level) }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconChevronDown, { className: "dsh-market-next__detail-chev", size: 16, strokeWidth: 1.6 })
                  ]
                }
              ),
              versionMenu && dshVersions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-vmenu", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dsh-market-next__detail-vhead", "aria-hidden": "true", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("dshVersion") }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("result") }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("pluginVersion") }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t("testedAt") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "dsh-market-next__detail-vlist", role: "listbox", "aria-label": t("versionsHint"), children: dshVersions.map((record, index) => {
                  const outcome2 = verificationOutcome(record);
                  const tested = pluginVersionOf(record);
                  const testedLabel = tested !== null && /^v?\d+\.\d+\.\d+/.test(tested) ? `v${tested.replace(/^v/, "")}` : "—";
                  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                    "li",
                    {
                      role: "option",
                      "aria-selected": record.version === (activeVersion?.version ?? ""),
                      className: `dsh-market-next__detail-vrow is-${outcome2}${record.current === true ? " is-current" : ""}`,
                      tabIndex: 0,
                      onClick: () => {
                        if (record.version === void 0 || record.version === null) return;
                        setDshVersion(record.version);
                        setVersionMenu(false);
                      },
                      onKeyDown: (event) => {
                        if (event.key !== "Enter" && event.key !== " ") return;
                        if (record.version === void 0 || record.version === null) return;
                        event.preventDefault();
                        setDshVersion(record.version);
                        setVersionMenu(false);
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "dsh-market-next__detail-vrow-dsh", children: [
                          "dsh ",
                          record.version ?? "—",
                          record.version !== void 0 && record.version !== null && runtimeVersion !== null && record.version === runtimeVersion && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-vcurrent", children: t("yourVersion") }),
                          record.current === true && record.version !== runtimeVersion && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-vcurrent", children: t("latestTested") })
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                          "span",
                          {
                            className: `dsh-market-next__detail-vrow-result is-${outcome2}${outcome2 === "passed" && levelNumberOf(record.level) === 4 ? " is-install" : ""}`,
                            children: [
                              levelOf(record.level),
                              " ",
                              verificationResultText(levelNumberOf(record.level), outcome2)
                            ]
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-vrow-plugin", children: testedLabel }),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__detail-vrow-date", children: formatTestedAt(record.checkedAt) })
                      ]
                    },
                    record.version ?? `verified-${index}`
                  );
                }) })
              ] })
            ] }),
            update !== null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__detail-btn dsh-market-next__detail-btn--primary",
                onClick: onUpdate,
                disabled: working,
                title: t("updateAvailableHint", { version: update }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconRefresh, { size: 14, strokeWidth: 1.8 }),
                  working ? t("working") : t("update")
                ]
              }
            ) : canInstall ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__detail-btn dsh-market-next__detail-btn--primary",
                onClick: onInstall,
                disabled: working,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(IconPlus, { size: 14, strokeWidth: 1.8 }),
                  working ? t("installing") : t("install")
                ]
              }
            ) : entry.installSpec === null && !installed ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dsh-market-next__muted", children: t("notInstallable") }) : null
          ] })
        ] })
      ] });
    }
    function versionOf(command) {
      const spec = versionInSpec(command);
      return spec !== null && spec.kind === "pinned" ? spec.value : null;
    }
    function formatTestedAt(value) {
      return formatShortDate(value);
    }
    function levelCell(entry, standing) {
      if (/ecosystem/i.test(entry.levelLabel)) {
        return { level: entry.level, label: levelLabel(entry.level, entry.levelLabel), tone: "plain" };
      }
      if (standing.basis === "index") {
        return { level: entry.level, label: levelLabel(entry.level, entry.levelLabel), tone: "plain" };
      }
      if (standing.passed === false) return { level: standing.level, label: t("levelFailed"), tone: "bad" };
      if (standing.scope.state === "historical") {
        return { level: standing.level, label: t("scopeHistorical"), tone: "ok" };
      }
      return { level: standing.level, label: levelLabel(standing.level, entry.levelLabel), tone: "ok" };
    }
    function verificationResultText(level, outcome) {
      if (outcome === "failed") return t("verifyFailed");
      if (outcome === "unknown") return t("verifyUnknown");
      if (level === 5) return t("levelVerified");
      if (level === 4) return t("levelInstallTested");
      return t("verifyPassed");
    }
    function levelCellHint(entry, standing, runtimeVersion) {
      if (/ecosystem/i.test(entry.levelLabel) || standing.basis === "index") return void 0;
      if (standing.passed === false && standing.basis === "latest") {
        return t("levelStaleHint", {
          index: entry.levelLabel === "" ? `L${entry.level}` : entry.levelLabel,
          level: `L${standing.level}`,
          result: t("levelFailed"),
          version: standing.record?.version ?? "—",
          date: formatShortDate(standing.record?.checkedAt)
        });
      }
      return scopeDetail(standing.scope, runtimeVersion);
    }
    function overallVerdict(entry, standing, runtimeVersion) {
      if (entry.healthStatus === "deleted") return { tone: "danger", title: t("verdictRepoGone") };
      if (entry.riskLevel === "critical" || entry.riskLevel === "high") {
        return { tone: "danger", title: t("verdictAvoid") };
      }
      if (entry.riskLevel === "medium") return { tone: "warn", title: t("verdictCautionInstall") };
      if (entry.riskLevel === "unknown") return { tone: "pending", title: t("verdictRiskUnknown") };
      const ecosystemSuffix = /^L\d\s*·\s*(.+)$/.exec(entry.levelLabel)?.[1]?.trim().toLowerCase() ?? "";
      if (ecosystemSuffix === "ecosystem plugin") {
        return { tone: "warn", title: t("verdictEcosystemPlugin"), detail: t("ecosystemProgressNote") };
      }
      if (ecosystemSuffix === "ecosystem app") {
        return { tone: "warn", title: t("verdictEcosystemApp") };
      }
      const local = typeof runtimeVersion === "string" && runtimeVersion !== "" ? runtimeVersion : "—";
      if (standing !== null && standing !== void 0 && standing.passed === false) {
        if (standing.basis === "runtime") {
          return { tone: "warn", title: t("verdictScopeFailed"), detail: t("verdictScopeFailedNote", { version: local }) };
        }
        return {
          tone: "warn",
          title: t("verdictLatestFailed"),
          detail: t("verdictLatestFailedNote", {
            version: standing.record?.version ?? "—",
            level: `L${standing.level}`,
            date: formatShortDate(standing.record?.checkedAt),
            index: entry.levelLabel === "" ? `L${entry.level}` : entry.levelLabel
          })
        };
      }
      if (standing?.scope.state === "historical") {
        const version = typeof standing.scope.latestPassed?.version === "string" ? standing.scope.latestPassed.version : "—";
        const date = formatShortDate(standing.scope.latestPassed?.checkedAt);
        return {
          tone: "info",
          title: t("verdictScopeStale"),
          detail: t("verdictScopeStaleNote", { version, date, local })
        };
      }
      const level = standing !== null && standing !== void 0 && standing.passed === true ? standing.level : entry.level;
      if (level >= 5) return { tone: "ok", title: t("verdictSafe") };
      if (level === 4) {
        return { tone: "info", title: t("verdictRunUnverified"), detail: t("verdictPreinstallNote") };
      }
      return { tone: "warn", title: t("verdictVerificationFailed"), detail: t("verdictPreinstallNote") };
    }

    // src/plugin/featured.ts
    var import_react13 = require("react");
    var FEATURED_SIZE = 12;
    var FEATURED_BASE_SEED = 0;
    function useFeatured() {
      const [entries, setEntries] = (0, import_react13.useState)([]);
      const [loading, setLoading] = (0, import_react13.useState)(true);
      const [seed, setSeed] = (0, import_react13.useState)(FEATURED_BASE_SEED);
      const lang = useLang();
      (0, import_react13.useEffect)(() => {
        let cancelled = false;
        const controller = new AbortController();
        setLoading(true);
        apiGet(
          "/featured",
          { seed: String(seed), limit: String(FEATURED_SIZE) },
          { signal: controller.signal }
        ).then((data) => {
          if (cancelled) return;
          setEntries(Array.isArray(data) ? data : []);
          setLoading(false);
        }).catch((error) => {
          if (cancelled || isAbort(error)) return;
          setEntries([]);
          setLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [seed, lang]);
      const refresh = (0, import_react13.useCallback)(() => setSeed((previous) => randomSeed(previous)), []);
      return { entries, loading, refresh };
    }
    function randomSeed(previous) {
      let next = Math.floor(Math.random() * 1e6);
      if (next <= 0 || next === previous) next = previous + 1;
      return next;
    }

    // src/plugin/install-progress.tsx
    var import_react14 = require("react");
    var import_jsx_runtime10 = require("react/jsx-runtime");
    function InstallProgressSheet({ state, onClose, onCancel, onRetry, onBackground }) {
      const [detailsOpen, setDetailsOpen] = (0, import_react14.useState)(true);
      const [copied, setCopied] = (0, import_react14.useState)(false);
      const bodyRef = (0, import_react14.useRef)(null);
      (0, import_react14.useEffect)(() => {
        if (state.phase !== "running") return;
        const node = bodyRef.current;
        if (node !== null) node.scrollTop = node.scrollHeight;
      }, [state.log, state.phase]);
      const copy = async () => {
        try {
          await navigator.clipboard.writeText(state.log);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          setCopied(false);
        }
      };
      const running = state.phase === "running";
      const dismiss = running && onBackground !== void 0 ? onBackground : onClose;
      const dismissRef = (0, import_react14.useRef)(dismiss);
      dismissRef.current = dismiss;
      (0, import_react14.useEffect)(() => {
        const onKeyDown = (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          dismissRef.current();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
      }, []);
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "div",
        {
          className: "dsh-market-next__modal-overlay",
          role: "presentation",
          onClick: (event) => {
            if (event.target === event.currentTarget) dismiss();
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
            "div",
            {
              className: "dsh-market-next__install-progress",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": t("installProgressTitle"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "button",
                  {
                    type: "button",
                    className: "dsh-market-next__detail-close",
                    onClick: dismiss,
                    "aria-label": t("close"),
                    title: t("close"),
                    children: "×"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("header", { className: "dsh-market-next__install-progress-head", children: [
                  running ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-market-next__spinner", "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                    "span",
                    {
                      className: `dsh-market-next__install-progress-mark is-${state.phase}`,
                      "aria-hidden": "true",
                      children: state.phase === "done" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(IconCheck, { size: 14, strokeWidth: 2.8 }) : state.phase === "failed" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(IconClose, { size: 13, strokeWidth: 2.6 }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-market-next__install-progress-mark-dash" })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: state.phase === "running" ? t("installProgressTitle") : state.phase === "done" ? t("installProgressDone") : state.phase === "cancelled" ? t("installProgressCancelled") : t("installProgressFailed") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "dsh-market-next__install-progress-card", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { children: state.title }),
                  state.batch !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                    "div",
                    {
                      className: "dsh-market-next__install-progress-batch",
                      role: "progressbar",
                      "aria-valuemin": 1,
                      "aria-valuemax": state.batch.total,
                      "aria-valuenow": state.batch.index,
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-market-next__install-progress-batch-head", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-market-next__install-progress-batch-name", children: state.batch.current }),
                          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-market-next__install-progress-batch-count", children: t("shareInstallProgress", { i: state.batch.index, n: state.batch.total }) })
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "dsh-market-next__install-progress-batch-track", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { width: Math.round(state.batch.index / state.batch.total * 100) + "%" } }) })
                      ]
                    }
                  ),
                  state.marketName !== null && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-market-next__install-progress-alias", children: state.marketName }),
                  state.description !== "" && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: state.description }),
                  state.resolving === true && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-market-next__install-progress-via", children: t("resolvingSource") }),
                  state.viaProxy === true && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-market-next__install-progress-via", children: t("installedViaProxy") }),
                  state.ecosystem === true && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-market-next__install-progress-via", children: t("ecosystemProgressNote") }),
                  state.viaNpm === true && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-market-next__install-progress-via", children: t("installedViaNpm") }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "dsh-market-next__install-progress-meta", children: [
                    state.version !== null && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: t("installVersion", { version: state.version }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "dsh-market-next__install-progress-spec", children: state.spec })
                  ] })
                ] }),
                state.error !== null && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "dsh-market-next__install-progress-error", children: state.error }),
                state.probe !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: `dsh-market-next__install-progress-probe is-${state.probe.state}`, children: state.probe.message }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "dsh-market-next__install-progress-bar", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-market-next__install-progress-toggle",
                      "aria-expanded": detailsOpen,
                      onClick: () => setDetailsOpen((open) => !open),
                      children: [
                        detailsOpen ? t("installDetailsHide") : t("installDetailsShow"),
                        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: `dsh-market-next__install-progress-caret${detailsOpen ? " is-open" : ""}`, "aria-hidden": "true", children: "⌃" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "dsh-market-next__install-progress-actions", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsh-market-next__button dsh-market-next__button--quiet",
                        onClick: () => void copy(),
                        disabled: state.log === "",
                        children: copied ? t("copied") : t("copyLog")
                      }
                    ),
                    running ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                      onBackground !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dsh-market-next__button",
                          onClick: onBackground,
                          title: t("installBackgroundHint"),
                          children: t("installBackground")
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                        "button",
                        {
                          type: "button",
                          className: "dsh-market-next__button",
                          onClick: onCancel,
                          disabled: state.cancelling,
                          children: state.cancelling ? t("installCancelling") : t("cancelInstall")
                        }
                      )
                    ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                      state.phase === "failed" && onRetry !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onRetry, children: t("retry") }),
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "dsh-market-next__button dsh-market-next__button--primary", onClick: onClose, children: t("close") })
                    ] })
                  ] })
                ] }),
                detailsOpen && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("pre", { ref: bodyRef, className: "dsh-market-next__install-progress-log", children: state.log === "" ? t("installDetailsNoOutput") : state.log })
              ]
            }
          )
        }
      );
    }
    function appendChunk(log, chunk) {
      const body = `${log}${chunk.text}`;
      if (chunk.exitCode === void 0 || chunk.exitCode === null) return body;
      return `${body}
    [exit ${chunk.exitCode}]
    `;
    }

    // src/plugin/install-runs.ts
    var runs = /* @__PURE__ */ new Map();
    var snapshot = [];
    var listeners3 = /* @__PURE__ */ new Set();
    function emit() {
      snapshot = [...runs.values()];
      for (const listener of listeners3) listener();
    }
    function subscribeInstallRuns(listener) {
      listeners3.add(listener);
      return () => listeners3.delete(listener);
    }
    function installRunsSnapshot() {
      return snapshot;
    }
    function startInstallRun(progress) {
      runs.set(progress.requestId, progress);
      emit();
    }
    function patchInstallRun(requestId, patch) {
      const current3 = runs.get(requestId);
      if (current3 === void 0) return;
      runs.set(requestId, { ...current3, ...patch });
      emit();
    }
    function getInstallRun(requestId) {
      return runs.get(requestId);
    }
    function forgetInstallRun(requestId) {
      if (runs.get(requestId)?.phase === "running") return;
      if (!runs.delete(requestId)) return;
      emit();
    }

    // src/plugin/install-queue.tsx
    var import_react15 = require("react");
    var import_jsx_runtime11 = require("react/jsx-runtime");
    function InstallQueue({ runs: runs2, onOpenRun, onCancelRun, showSubject = false }) {
      const [open, setOpen] = (0, import_react15.useState)(false);
      const wrapRef = (0, import_react15.useRef)(null);
      (0, import_react15.useEffect)(() => {
        if (!open) return void 0;
        const onPointerDown = (event) => {
          if (wrapRef.current !== null && !wrapRef.current.contains(event.target)) setOpen(false);
        };
        const onKeyDown = (event) => {
          if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
          document.removeEventListener("mousedown", onPointerDown);
          document.removeEventListener("keydown", onKeyDown);
        };
      }, [open]);
      if (runs2.length === 0) return null;
      const running = runs2.filter((run) => run.phase === "running").length;
      const failed = runs2.filter((run) => run.phase === "failed").length;
      const tone = running > 0 ? "is-running" : failed > 0 ? "is-failed" : "is-idle";
      const subject = showSubject ? runs2.find((run) => run.phase === "running") ?? runs2[0] : void 0;
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-market-next__queue", ref: wrapRef, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          "button",
          {
            type: "button",
            className: `dsh-market-next__button dsh-market-next__queue-button ${tone}`,
            onClick: () => setOpen((value) => !value),
            "aria-expanded": open,
            "aria-label": t("installQueueHint"),
            title: t("installQueueHint"),
            children: [
              running > 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(InstallIcon, {}) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: `dsh-market-next__run-dot${failed > 0 ? " is-failed" : ""}`, "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-market-next__queue-label", children: running > 0 ? t("installQueueRunning") : failed > 0 ? t("installQueueFailed") : t("installQueueDone") }),
              subject !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-market-next__queue-subject", title: subject.title, children: subject.title }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-market-next__queue-count", children: runs2.length })
            ]
          }
        ),
        open && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "dsh-market-next__queue-pop", role: "dialog", "aria-label": t("installQueueHint"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "dsh-market-next__queue-head", children: t("installQueueHead") }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", { className: "dsh-market-next__queue-list", children: runs2.map((run) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("li", { className: "dsh-market-next__queue-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__queue-main",
                onClick: () => {
                  setOpen(false);
                  onOpenRun(run.requestId);
                },
                title: run.spec,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "dsh-market-next__queue-title", children: run.title }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: `dsh-market-next__queue-state is-${run.phase}`, children: [
                    run.phase === "running" && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(InstallIcon, { size: 10 }),
                    run.phase === "running" ? t("runRunning") : run.phase === "failed" ? t("runFailed") : run.phase === "cancelled" ? t("runCancelled") : t("runDone")
                  ] })
                ]
              }
            ),
            run.phase === "running" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__queue-action",
                onClick: () => onCancelRun(run.requestId),
                children: t("cancel")
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "button",
              {
                type: "button",
                className: "dsh-market-next__queue-action",
                onClick: () => {
                  setOpen(false);
                  onOpenRun(run.requestId);
                },
                children: t("queueView")
              }
            )
          ] }, run.requestId)) })
        ] })
      ] });
    }
    function InstallIcon({ size = 14 }) {
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(IconDownload, { className: "dsh-market-next__install-icon", size, strokeWidth: 1.6 });
    }

    // src/plugin/installed.tsx
    var import_react16 = require("react");
    var import_jsx_runtime12 = require("react/jsx-runtime");
    function tileText(name) {
      const scoped = /^@([^/]+)\/(.+)$/.exec(name);
      const base = scoped === null ? name : scoped[2] ?? name;
      const letter = (base.replace(/^dsh[-_]?/i, "") || base).slice(0, 1).toUpperCase();
      return scoped === null ? letter : `${scoped[1].slice(0, 1).toUpperCase()}${letter}`;
    }
    function ownerOfBundle(bundle) {
      const candidates = [bundle.source, bundle.installTarget?.spec];
      for (const candidate of candidates) {
        if (typeof candidate !== "string" || candidate === "") continue;
        const fromShorthand = /^github:([^/\s]+)\//i.exec(candidate);
        if (fromShorthand !== null) return fromShorthand[1];
        const fromUrl = /(?:github\.com[/:])([^/\s]+)\//i.exec(candidate);
        if (fromUrl !== null) return fromUrl[1];
      }
      const scoped = /^@([^/]+)\//.exec(bundle.name);
      return scoped === null ? null : scoped[1];
    }
    function InstalledAvatar({ bundle }) {
      const owner = ownerOfBundle(bundle);
      const [loaded, setLoaded] = (0, import_react16.useState)(false);
      const [failed, setFailed] = (0, import_react16.useState)(false);
      const tile = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-tile", "aria-hidden": "true", children: tileText(bundle.name) });
      if (owner === null || failed) return tile;
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsh-market-next__bundle-tile dsh-market-next__bundle-tile--avatar", "aria-hidden": "true", children: [
        tileText(bundle.name),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "img",
          {
            className: `dsh-market-next__bundle-avatar${loaded ? " is-loaded" : ""}`,
            src: `https://github.com/${encodeURIComponent(owner)}.png?size=80`,
            alt: "",
            loading: "lazy",
            decoding: "async",
            referrerPolicy: "no-referrer",
            onLoad: () => setLoaded(true),
            onError: () => setFailed(true)
          }
        )
      ] });
    }
    function sourceKey(bundle) {
      if (isLinked(bundle)) return "sourceLocal";
      if (bundle.availability === "installation") return "sourceBuiltIn";
      const source = bundle.source ?? "";
      if (/^github:|^gitlab:|^bitbucket:|^https?:\/\//i.test(source)) return "sourceGit";
      if (source.startsWith("file:")) return "sourceLocal";
      return "sourceRegistry";
    }
    function InstalledView({
      bundles,
      plain,
      onOpenPlain,
      loading,
      error,
      onToggle,
      onRemove,
      onInspect,
      onReload,
      needle,
      onBrowse,
      working
    }) {
      const [open, setOpen] = (0, import_react16.useState)(null);
      const [tab, setTab] = (0, import_react16.useState)("enabled");
      const filtered = (0, import_react16.useMemo)(() => {
        const text = needle.trim().toLowerCase();
        if (text === "") return bundles;
        return bundles.filter((bundle) => {
          const haystack = `${bundle.name} ${bundle.description ?? ""} ${bundle.source ?? ""}`.toLowerCase();
          return haystack.includes(text);
        });
      }, [bundles, needle]);
      const enabledBundles = filtered.filter((bundle) => bundle.enabled);
      const disabledBundles = filtered.filter((bundle) => !bundle.enabled);
      const activeBundles = tab === "enabled" ? enabledBundles : disabledBundles;
      const community = activeBundles.filter((bundle) => !isOfficialBundle(bundle));
      const official = activeBundles.filter(isOfficialBundle);
      const enabledCount = bundles.filter((bundle) => bundle.enabled).length + plain.length;
      const disabledCount = bundles.filter((bundle) => !bundle.enabled).length;
      const overrides = bundles.reduce((total, bundle) => total + bundle.overrides.length, 0);
      const plainFiltered = (0, import_react16.useMemo)(() => {
        const text = needle.trim().toLowerCase();
        if (text === "") return plain;
        return plain.filter(({ entry }) => {
          const summary = entry.summary?.text ?? "";
          const haystack = `${entry.displayName} ${entry.name} ${entry.alias} ${entry.description} ${summary}`.toLowerCase();
          return haystack.includes(text);
        });
      }, [needle, plain]);
      if (loading && bundles.length === 0 && plain.length === 0) {
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-market-next__muted", children: t("readingBundles") });
      }
      if (error !== null && bundles.length === 0 && plain.length === 0) {
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__placeholder", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-market-next__placeholder-title", children: t("installedUnavailable") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-market-next__muted", children: t("bundlesReadFailed", { msg: error }) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onReload, disabled: loading, children: loading ? t("loading") : t("retry") })
        ] });
      }
      if (bundles.length === 0 && plain.length === 0) {
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-market-next__empty-title", children: t("installedEmptyTitle") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-market-next__muted", children: t("installedEmptyHint") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "dsh-market-next__button dsh-market-next__button--primary", onClick: onBrowse, children: t("browseMarket") })
        ] });
      }
      const renderRow = (bundle) => {
        const state = installStateOf(bundle);
        const busy = working === bundle.name;
        const linked = isLinked(bundle);
        const protectedRow = bundle.readOnlyReason !== void 0;
        const expanded = open === bundle.name;
        const target = linked ? linkedTarget(bundle) : null;
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
          "article",
          {
            className: `dsh-market-next__bundle${bundle.enabled ? "" : " dsh-market-next__bundle--off"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(InstalledAvatar, { bundle }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-identity", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-title", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-name", children: bundle.name }),
                    bundle.version !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsh-market-next__version", children: [
                      "v",
                      bundle.version
                    ] }),
                    isOfficialBundle(bundle) && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__badge dsh-market-next__badge--state-provided", children: t("officialBadge") }),
                    protectedRow && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__badge dsh-market-next__badge--state-provided", children: t("unmanaged") })
                  ] }),
                  bundle.description !== void 0 && bundle.description !== "" && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-market-next__bundle-desc", children: bundle.description }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "dsh-market-next__bundle-facts", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: `dsh-market-next__bundle-status${bundle.enabled ? " is-on" : ""}`, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__dot-state", "aria-hidden": "true" }),
                      bundle.enabled ? t("running") : t("disabled")
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__dot", children: "·" }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t("componentsCount", { n: bundle.rows.length }) }),
                    bundle.overrides.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__dot", children: "·" }),
                      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t("overridesCount", { n: bundle.overrides.length }) })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__dot", children: "·" }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-source", children: t(sourceKey(bundle)) }),
                    target !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-path", children: target })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-actions", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                    ToggleSwitch,
                    {
                      checked: bundle.enabled,
                      label: bundle.enabled ? t("disableAction", { name: bundle.name }) : t("enableAction", { name: bundle.name }),
                      title: protectedRow ? t("managedElsewhere") : void 0,
                      disabled: busy || protectedRow,
                      onChange: (next) => onToggle(bundle, next)
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-market-next__bundle-more",
                      "aria-expanded": expanded,
                      "aria-label": expanded ? t("collapse") : t("expand"),
                      title: expanded ? t("collapse") : t("expand"),
                      disabled: bundle.rows.length === 0 && bundle.overrides.length === 0,
                      onClick: () => setOpen(expanded ? null : bundle.name),
                      children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconChevronDown, { size: 14, strokeWidth: 1.6 })
                    }
                  )
                ] })
              ] }),
              expanded && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-parts", children: [
                bundle.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-part", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-part-key", children: t("rowsLabel") }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-chips", children: bundle.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-chip", title: row.moduleName, children: row.rowId }, row.rowId)) })
                ] }),
                bundle.overrides.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-part", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-part-key", children: t("overridesLabel") }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-chips", children: bundle.overrides.map((rowId) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-chip", children: rowId }, rowId)) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-parts-foot", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "dsh-market-next__button dsh-market-next__button--quiet", disabled: busy, onClick: () => onInspect(bundle), children: t("details") }),
                  state.status !== "provided" && bundle.removable && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                    "button",
                    {
                      type: "button",
                      className: "dsh-market-next__button dsh-market-next__button--quiet dsh-market-next__button--danger-text",
                      disabled: busy,
                      onClick: () => onRemove(bundle),
                      children: t("uninstall")
                    }
                  )
                ] })
              ] })
            ]
          },
          bundle.name
        );
      };
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__installed", children: [
        error !== null && (bundles.length > 0 || plain.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__notice dsh-market-next__notice--danger", role: "alert", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t("bundlesReadFailed", { msg: error }) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onReload, disabled: loading, children: loading ? t("loading") : t("retry") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__toolbar-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t("installedSummary", { n: bundles.length + plain.length, o: overrides }) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "dsh-market-next__meta-actions", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "dsh-market-next__icon-button", disabled: loading, onClick: onReload, title: t("refreshList"), children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconRefresh, { className: loading ? "dsh-market-next__spin" : void 0, size: 15, strokeWidth: 1.5 }) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__installed-tabs", role: "tablist", "aria-label": t("installed"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": tab === "enabled",
              className: `dsh-market-next__installed-tab${tab === "enabled" ? " is-active" : ""}`,
              onClick: () => setTab("enabled"),
              children: [
                t("installed"),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__installed-tab-count", children: enabledCount })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": tab === "disabled",
              className: `dsh-market-next__installed-tab${tab === "disabled" ? " is-active" : ""}`,
              onClick: () => setTab("disabled"),
              children: [
                t("disabled"),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__installed-tab-count", children: disabledCount })
              ]
            }
          )
        ] }),
        tab === "enabled" && enabledBundles.length === 0 && plainFiltered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-market-next__muted", children: needle.trim() === "" ? t("noBundles") : t("noMatch") }),
        tab === "disabled" && disabledBundles.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-market-next__muted", children: needle.trim() === "" ? t("installedTabEmptyDisabled") : t("noMatch") }),
        [
          [t("communityBundles"), community],
          [t("officialBundles"), official]
        ].map(
          ([label, list]) => list.length === 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "dsh-market-next__installed-group", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("h3", { children: [
              label,
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__group-count", children: list.length })
            ] }),
            list.map(renderRow)
          ] }, label)
        ),
        tab === "enabled" && plainFiltered.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "dsh-market-next__installed-group", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("h3", { children: [
            t("plainDependencies"),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__group-count", children: plainFiltered.length })
          ] }),
          plainFiltered.map(({ entry, version }) => {
            const blurb = blurbOf(entry);
            return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("article", { className: "dsh-market-next__bundle dsh-market-next__bundle--plain", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-tile", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(IconPackage, { size: 16, strokeWidth: 1.7 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-identity", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dsh-market-next__bundle-title", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-name", children: entry.displayName || entry.alias || entry.name }),
                  version !== null && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "dsh-market-next__version", children: [
                    "v",
                    version
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsm-badge dsm-badge--eco", children: t("plainDependencyBadge") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "dsh-market-next__bundle-desc", children: [
                  blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(AiSummaryTag, {}),
                  blurb.text
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "dsh-market-next__bundle-facts", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dsh-market-next__bundle-source", children: t("plainDependencyNote") }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "dsh-market-next__bundle-actions", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                "button",
                {
                  type: "button",
                  className: "dsh-market-next__button dsh-market-next__button--quiet",
                  onClick: () => onOpenPlain(entry),
                  children: t("details")
                }
              ) })
            ] }) }, entry.id);
          })
        ] })
      ] });
    }

    // src/plugin/package-name.ts
    function packageNameOfEntry(entry) {
      if (typeof entry.packageName === "string" && entry.packageName !== "") {
        return entry.packageName.toLowerCase();
      }
      const spec = entry.installSpec ?? "";
      if (spec !== "" && !/^[a-z][a-z0-9+.-]*:/i.test(spec)) {
        const at = spec.lastIndexOf("@");
        return (at > 0 ? spec.slice(0, at) : spec).toLowerCase();
      }
      return entry.alias.startsWith("@") ? entry.alias.toLowerCase() : "";
    }

    // src/plugin/rank-data.ts
    var import_react17 = require("react");
    function boardRequest(board, offset, limit) {
      if (board === "npm-total") return { route: "/npm-board", params: { offset: String(offset), limit: String(limit) } };
      return { route: "/rank", params: { board, offset: String(offset), limit: String(limit) } };
    }
    function boardsAfter(previous, page) {
      const next = page.boards;
      return Array.isArray(next) && next.length > 0 ? next : previous;
    }
    var BOARD_ORDER = ["stars", "star-gain", "npm-total", "npm-week", "new-arrivals", "active"];
    function orderBoards(boards) {
      const rankOf = (id) => {
        const index = BOARD_ORDER.indexOf(id);
        return index === -1 ? BOARD_ORDER.length : index;
      };
      return [...boards].sort((a, b) => rankOf(a.id) - rankOf(b.id));
    }
    var RANK_PAGE_SIZE = 50;
    function orderRankEntries(entries) {
      const rankOf = (entry) => {
        const value = entry.boardRank ?? entry.rank;
        return Number.isFinite(value) && value > 0 ? value : Number.MAX_SAFE_INTEGER;
      };
      return [...entries].sort((a, b) => rankOf(a) - rankOf(b) || a.name.localeCompare(b.name));
    }
    function useRank(board, enabled = true) {
      const [entries, setEntries] = (0, import_react17.useState)([]);
      const [boards, setBoards] = (0, import_react17.useState)([]);
      const [labels, setLabels] = (0, import_react17.useState)({});
      const [total, setTotal] = (0, import_react17.useState)(0);
      const [nextOffset, setNextOffset] = (0, import_react17.useState)(null);
      const [loading, setLoading] = (0, import_react17.useState)(true);
      const [error, setError] = (0, import_react17.useState)(null);
      const [nonce, setNonce] = (0, import_react17.useState)(0);
      const [inFlight, setInFlight] = (0, import_react17.useState)(false);
      const lock = (0, import_react17.useRef)(false);
      const generation = (0, import_react17.useRef)(0);
      (0, import_react17.useEffect)(() => {
        if (!enabled) return void 0;
        let cancelled = false;
        const controller = new AbortController();
        generation.current += 1;
        lock.current = false;
        setLoading(true);
        setNextOffset(null);
        const first = boardRequest(board, 0, RANK_PAGE_SIZE);
        apiGet(first.route, first.params, { signal: controller.signal }).then((data) => {
          if (cancelled) return;
          setEntries(data.entries);
          setBoards((current3) => boardsAfter(current3, data));
          setLabels(data.labels ?? {});
          setTotal(data.total);
          setNextOffset(data.nextOffset);
          setError(null);
          setLoading(false);
        }).catch((failure) => {
          if (cancelled || isAbort(failure)) return;
          setError(failure instanceof Error ? failure.message : String(failure));
          setLoading(false);
        });
        return () => {
          cancelled = true;
          controller.abort();
        };
      }, [board, nonce, enabled]);
      const loadMore = (0, import_react17.useCallback)(() => {
        if (nextOffset === null || lock.current) return;
        lock.current = true;
        setInFlight(true);
        const startedFor = generation.current;
        const more = boardRequest(board, nextOffset, RANK_PAGE_SIZE);
        apiGet(more.route, more.params).then((data) => {
          if (startedFor !== generation.current) return;
          setEntries((current3) => {
            const seen = new Set(current3.map((entry) => entry.id));
            return [...current3, ...data.entries.filter((entry) => !seen.has(entry.id))];
          });
          setNextOffset(data.nextOffset);
          setError(null);
        }).catch((failure) => {
          if (startedFor !== generation.current) return;
          setError(failure instanceof Error ? failure.message : String(failure));
        }).finally(() => {
          if (startedFor !== generation.current) return;
          lock.current = false;
          setInFlight(false);
        });
      }, [board, nextOffset]);
      const retry = (0, import_react17.useCallback)(() => setNonce((value) => value + 1), []);
      return {
        entries,
        boards,
        labels,
        total,
        // A page load and a first-page load both mean "still fetching", so the sentinel
        // spinner covers whichever is running.
        loading: loading || inFlight,
        error,
        hasMore: nextOffset !== null,
        loadMore,
        retry
      };
    }

    // src/plugin/rank-view.tsx
    var import_react18 = require("react");
    var import_jsx_runtime13 = require("react/jsx-runtime");
    var LOADING_LINE_DELAY_MS = 400;
    function useDelayedFlag(active, delay) {
      const [on, setOn] = (0, import_react18.useState)(false);
      (0, import_react18.useEffect)(() => {
        if (!active) {
          setOn(false);
          return void 0;
        }
        const timer = setTimeout(() => setOn(true), delay);
        return () => clearTimeout(timer);
      }, [active, delay]);
      return on;
    }
    function labelTitle(labels, id) {
      const raw = labels[id]?.title;
      if (typeof raw === "string") return raw;
      if (raw === void 0) return "";
      const lang = getLang();
      return raw[lang] ?? raw.zh ?? raw.en ?? "";
    }
    function cumulativeBucket(entry, labels) {
      if (entry.category !== "npm-total") return null;
      const id = entry.labels.find((label) => label.startsWith("npm-total-"));
      if (id === void 0) return null;
      const title = labelTitle(labels, id);
      return title === "" ? null : title;
    }
    function RankView({
      entries,
      labels,
      loading,
      error,
      hasMore,
      onOpen,
      onInstall,
      onRetry,
      onLoadMore
    }) {
      const sentinel = useInfiniteScroll({ hasMore, loading, onReach: onLoadMore });
      const ordered = orderRankEntries(entries);
      const showLoading = useDelayedFlag(loading, LOADING_LINE_DELAY_MS);
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dshso-market__rank", children: [
        error !== null && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "dshso-market__notice dshso-market__notice--danger", role: "alert", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t("indexReadFailed", { msg: error }) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "dshso-market__button", onClick: onRetry, children: t("retry") })
        ] }),
        showLoading && entries.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dshso-market__muted", children: t("loading") }),
        !loading && entries.length === 0 && error === null && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "dshso-market__muted", children: t("noMatch") }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("ol", { className: "dshso-market__rank-list", children: ordered.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          RankRow,
          {
            entry,
            labels,
            onOpen: () => onOpen(entry),
            onInstall: () => onInstall(entry)
          },
          `${entry.category}:${entry.id}`
        )) }),
        hasMore && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { ref: sentinel, className: "dshso-market__sentinel", "aria-hidden": "true", children: loading && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dshso-market__spinner" }) })
      ] });
    }
    function ownerOfRank(entry) {
      for (const candidate of [entry.repository, entry.source]) {
        if (typeof candidate !== "string" || candidate === "") continue;
        const shorthand = /^github:([^/\s]+)\//i.exec(candidate);
        if (shorthand !== null) return shorthand[1];
        const url = /(?:github\.com[/:])([^/\s]+)\//i.exec(candidate);
        if (url !== null) return url[1];
      }
      return entry.author === "" ? null : entry.author;
    }
    function RankRow({
      entry,
      labels,
      onOpen,
      onInstall
    }) {
      const title = entry.title !== "" ? entry.title : entry.name;
      const shown = entry.boardRank ?? entry.rank;
      const exactTotal = entry.category === "npm-total" && typeof entry.downloadsTotal === "number" ? entry.downloadsTotal : null;
      const cumulative = exactTotal === null ? cumulativeBucket(entry, labels) : null;
      const blurb = blurbOf(entry);
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { className: "dshso-market__rank-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "dshso-market__rank-main", onClick: onOpen, children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: `dshso-market__rank-index${shown <= 3 ? " dshso-market__rank-index--top" : ""}`, children: shown > 0 ? shown : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(PluginAvatar, { id: entry.id, name: title, alias: entry.name, owner: ownerOfRank(entry), size: 34 }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dshso-market__rank-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dshso-market__rank-title-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dshso-market__card-title", children: title }),
              entry.author !== "" && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dshso-market__muted", children: entry.author }),
              typeof entry.level === "number" && entry.level > 0 && (/ecosystem/i.test(entry.levelLabel ?? "") ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dsm-badge dsm-badge--eco", title: t("ecosystemPluginHint"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconPackage, { size: 10, strokeWidth: 1.8 }),
                `L${entry.level} · ${levelLabel(entry.level, entry.levelLabel ?? "")}`
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: `dsm-badge${entry.level >= 4 ? " dsm-badge--ok" : ""}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IconCheck, { size: 11, strokeWidth: 2.4 }),
                `L${entry.level} ${levelLabel(entry.level, entry.levelLabel ?? "")}`
              ] })),
              typeof entry.riskLevel === "string" && entry.riskLevel !== "" && entry.riskLevel !== "unknown" && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
                "span",
                {
                  className: "dsm-badge" + (entry.riskLevel === "medium" ? " dsm-badge--warn" : entry.riskLevel === "high" || entry.riskLevel === "critical" ? " dsm-badge--danger" : ""),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dsm-dot" }),
                    riskLabel(entry.riskLevel)
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dshso-market__card-desc", children: [
              blurb.ai && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(AiSummaryTag, {}),
              blurb.text === "" ? t("noDescription") : blurb.text
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dshso-market__rank-stats", children: [
            entry.stars > 0 && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dshso-market__stat", title: t("starsLabel", { n: entry.stars }), children: [
              "★ ",
              compact(entry.stars)
            ] }),
            exactTotal !== null ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dshso-market__stat", title: t("totalDownloadsLabel", { n: exactTotal }), children: [
              "↓ ",
              compact(exactTotal)
            ] }) : cumulative !== null ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dshso-market__stat", title: t("cumulativeLabel"), children: cumulative }) : entry.downloads !== null && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "dshso-market__stat", title: t("downloadsLabel", { n: entry.downloads }), children: [
              "↓ ",
              compact(entry.downloads)
            ] })
          ] })
        ] }),
        entry.installSpec != null && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "button",
          {
            type: "button",
            className: "dshso-market__rank-install",
            title: t("install"),
            onClick: onInstall,
            children: t("install")
          }
        )
      ] });
    }

    // src/plugin/toolbar.tsx
    var import_react19 = require("react");
    var import_jsx_runtime14 = require("react/jsx-runtime");
    function FilterPanel({
      query,
      onChange,
      onReset,
      onRefresh,
      refreshing = false
    }) {
      return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__filters", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(FacetGroup, { label: t("verification"), children: LEVELS.map((level) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
          FacetToggle,
          {
            active: query.levels.includes(level),
            label: `L${level}`,
            onToggle: () => onChange({ levels: toggle(query.levels, level), offset: 0 })
          },
          level
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(FacetGroup, { label: t("risk"), children: RISKS.map((risk) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
          FacetToggle,
          {
            active: query.risks.includes(risk),
            label: riskLabel(risk),
            onToggle: () => onChange({ risks: toggle(query.risks, risk), offset: 0 })
          },
          risk
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(FacetGroup, { label: t("kind"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(FacetToggle, { active: query.kinds.length === 0, label: t("all"), onToggle: () => onChange({ kinds: [], offset: 0 }) }),
          KINDS.map((kind) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            FacetToggle,
            {
              active: query.kinds.includes(kind),
              label: kindLabel(kind),
              onToggle: () => onChange({ kinds: toggle(query.kinds, kind), offset: 0 })
            },
            kind
          ))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__filters-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { className: "dsh-market-next__check", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              "input",
              {
                type: "checkbox",
                checked: query.installable,
                onChange: (event) => onChange({ installable: event.target.checked, offset: 0 })
              }
            ),
            t("installableOnly")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: onReset, children: t("resetFilters") }),
          onRefresh !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
            "button",
            {
              type: "button",
              className: "dsh-market-next__button",
              disabled: refreshing,
              onClick: onRefresh,
              children: refreshing ? t("refreshing") : t("refreshIndex")
            }
          )
        ] })
      ] });
    }
    function FacetGroup({ label, children }) {
      return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dsh-market-next__facet-group", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dsh-market-next__facet-label", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dsh-market-next__facet-values", children })
      ] });
    }
    function FacetToggle({ active, label, onToggle }) {
      return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        "button",
        {
          type: "button",
          className: `dsh-market-next__chip${active ? " dsh-market-next__chip--active" : ""}`,
          "aria-pressed": active,
          onClick: onToggle,
          children: label
        }
      );
    }
    function toggle(list, value) {
      return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
    }

    // src/plugin/updates.ts
    var import_react20 = require("react");
    var CACHE_TTL_MS = 10 * 60 * 1e3;
    var CONCURRENCY = 3;
    var cache = /* @__PURE__ */ new Map();
    function newestUsable(versions) {
      const usable = (version) => version.bundle !== false && version.incompatible === void 0;
      const stable = versions.filter((version) => usable(version) && version.prerelease !== true);
      const pool = stable.length > 0 ? stable : versions.filter(usable);
      return pool[0]?.version ?? null;
    }
    async function mapLimit(items, limit, mapper) {
      const results = new Array(items.length);
      let cursor = 0;
      const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
        for (; ; ) {
          const index = cursor;
          cursor += 1;
          if (index >= items.length) return;
          results[index] = await mapper(items[index]);
        }
      });
      await Promise.all(workers);
      return results;
    }
    function useUpdates({
      controller,
      bundles,
      enabled
    }) {
      const [items, setItems] = (0, import_react20.useState)([]);
      const [checking, setChecking] = (0, import_react20.useState)(false);
      const [checked, setChecked] = (0, import_react20.useState)(false);
      const [error, setError] = (0, import_react20.useState)(null);
      const [nonce, setNonce] = (0, import_react20.useState)(0);
      const running = (0, import_react20.useRef)(false);
      const candidates = (0, import_react20.useMemo)(
        () => bundles.filter(
          (bundle) => bundle.installed && (bundle.update === "registry" || bundle.update === void 0 && bundle.updatable === true) && typeof bundle.version === "string" && bundle.version !== ""
        ),
        [bundles]
      );
      const signature = candidates.map((bundle) => `${bundle.name}@${String(bundle.version)}`).join("|");
      (0, import_react20.useEffect)(() => {
        if (!enabled || running.current) return;
        if (candidates.length === 0) {
          setItems([]);
          setChecked(true);
          return;
        }
        let cancelled = false;
        running.current = true;
        setChecking(true);
        setError(null);
        void (async () => {
          try {
            const results = await mapLimit(candidates, CONCURRENCY, async (bundle) => {
              const installed = bundle.version;
              const key = `${bundle.name}@${installed}`;
              const remembered = cache.get(key);
              if (remembered !== void 0 && Date.now() - remembered.at < CACHE_TTL_MS) {
                return {
                  name: bundle.name,
                  installed,
                  latest: remembered.latest,
                  registry: remembered.registry,
                  failure: null
                };
              }
              try {
                const list = await controller.listVersions(bundle.name);
                if (list.status !== "listed") {
                  cache.set(key, { latest: null, registry: null, at: Date.now() });
                  return { name: bundle.name, installed, latest: null, registry: null, failure: null };
                }
                const latest = newestUsable(list.versions);
                cache.set(key, { latest, registry: list.registry, at: Date.now() });
                return { name: bundle.name, installed, latest, registry: list.registry, failure: null };
              } catch (failure) {
                return {
                  name: bundle.name,
                  installed,
                  latest: null,
                  registry: null,
                  failure: failure instanceof Error ? failure.message : String(failure)
                };
              }
            });
            if (cancelled) return;
            const failures = results.filter((row) => row.failure !== null);
            if (failures.length > 0 && failures.length === results.length) {
              setError(failures[0]?.failure ?? "the update check failed");
            }
            const available = results.filter((row) => row.latest !== null);
            setItems(available);
            setChecked(true);
          } catch (failure) {
            if (!cancelled) setError(failure instanceof Error ? failure.message : String(failure));
          } finally {
            running.current = false;
            if (!cancelled) setChecking(false);
          }
        })();
        return () => {
          cancelled = true;
        };
      }, [enabled, signature, nonce, candidates, controller]);
      const check = (0, import_react20.useCallback)(() => {
        cache.clear();
        setNonce((value) => value + 1);
      }, []);
      const dismiss = (0, import_react20.useCallback)((name) => {
        setItems((current3) => current3.filter((item) => item.name !== name));
      }, []);
      return { items, checking, checked, error, check, dismiss };
    }

    // src/plugin/settings.ts
    var KEY = "dsh-market-next:install-settings";
    var DEFAULT_SETTINGS = {
      registry: NPMMIRROR_REGISTRY,
      preferNpm: true,
      proxy: "auto"
    };
    function loadSettings() {
      try {
        const raw = window.localStorage.getItem(KEY);
        if (raw === null) return { ...DEFAULT_SETTINGS };
        const parsed = JSON.parse(raw);
        return {
          registry: typeof parsed?.registry === "string" ? parsed.registry : DEFAULT_SETTINGS.registry,
          preferNpm: typeof parsed?.preferNpm === "boolean" ? parsed.preferNpm : DEFAULT_SETTINGS.preferNpm,
          // Existing profiles may carry a manually chosen proxy. The new model is one
          // auto-probe switch, so any legacy non-empty value means "try the accelerators".
          proxy: typeof parsed?.proxy === "string" && parsed.proxy.trim() !== "" ? "auto" : DEFAULT_SETTINGS.proxy
        };
      } catch {
        return { ...DEFAULT_SETTINGS };
      }
    }
    function saveSettings(settings) {
      try {
        window.localStorage.setItem(KEY, JSON.stringify(settings));
      } catch {
      }
    }
    function registryOption(registry) {
      const trimmed = registry.trim();
      return /^https?:\/\//i.test(trimmed) ? trimmed : void 0;
    }

    // src/plugin/settings-sheet.tsx
    var import_react21 = require("react");
    var import_jsx_runtime15 = require("react/jsx-runtime");
    var NPM_PRESETS = [
      { label: "npmmirror", url: NPMMIRROR_REGISTRY },
      { label: "腾讯云", url: "https://mirrors.cloud.tencent.com/npm/" },
      { label: "npmjs", url: "https://registry.npmjs.org" }
    ];
    var GITHUB_PRESETS = [
      { label: "ghproxy", url: "https://ghproxy.net/" },
      { label: "gh-proxy", url: "https://gh-proxy.com/" },
      { label: "ghfast", url: "https://ghfast.top/" }
    ];
    function SettingsSheet({
      settings,
      hostRegistry,
      onSave,
      onClose
    }) {
      const [tab, setTab] = (0, import_react21.useState)("network");
      const [draft, setDraft] = (0, import_react21.useState)(settings);
      const [testing, setTesting] = (0, import_react21.useState)(false);
      const [test, setTest] = (0, import_react21.useState)({ tone: "idle", text: t("testIdle") });
      const npmOn = draft.registry.trim() !== "";
      const githubOn = draft.proxy.trim() !== "";
      const update = (patch) => {
        setDraft((current3) => ({ ...current3, ...patch }));
        setTest({ tone: "idle", text: t("testIdle") });
      };
      const toggleNpm = () => {
        update({ registry: npmOn ? "" : NPMMIRROR_REGISTRY });
      };
      const toggleGithub = () => {
        update({ proxy: githubOn ? "" : "auto" });
      };
      const runTest = async () => {
        const npmTargets = npmOn ? [draft.registry.trim()] : [];
        const githubTargets = githubOn ? GITHUB_PRESETS.map((preset) => preset.url) : [];
        if (npmTargets.length === 0 && githubTargets.length === 0) {
          setTest({ tone: "idle", text: t("testNoTarget") });
          return;
        }
        setTesting(true);
        setTest({ tone: "idle", text: t("testing") });
        try {
          const npmResults = await Promise.all(
            npmTargets.map((url) => apiGet("/probe", { url }))
          );
          const githubResults = await Promise.all(
            githubTargets.map((url) => apiGet("/probe", { url }))
          );
          const npmOk = npmResults.every((result) => result.reachable);
          const githubOk = githubResults.length === 0 || githubResults.some((result) => result.reachable);
          const times = [...npmResults, ...githubResults].map((result) => result.ms);
          const slowest = times.length === 0 ? 0 : Math.max(...times);
          setTest(
            npmOk && githubOk ? { tone: "ok", text: t("testOk", { ms: slowest }) } : { tone: "bad", text: t("testFail") }
          );
        } catch {
          setTest({ tone: "bad", text: t("testFail") });
        } finally {
          setTesting(false);
        }
      };
      const save = () => {
        onSave({
          registry: registryOption(draft.registry) ?? "",
          preferNpm: draft.preferNpm,
          proxy: draft.proxy.trim()
        });
      };
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dsh-market-next__detail-overlay", role: "presentation", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
        "div",
        {
          className: "dsm-settings",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "dsm-settings-title",
          onClick: (event) => event.stopPropagation(),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-head", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { id: "dsm-settings-title", children: t("settingsTitle") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsm-set-sub", children: t("settingsSubtitle") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "dsm-set-close", onClick: onClose, "aria-label": t("close"), title: t("close"), children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconClose, { size: 16, strokeWidth: 1.6 }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dsm-set-tabs", role: "tablist", "aria-label": t("settingsTabs"), children: [
              ["network", t("settingsTabNetwork")],
              ["about", t("settingsTabAbout")]
            ].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": tab === id,
                className: `dsm-set-tab${tab === id ? " is-active" : ""}`,
                onClick: () => setTab(id),
                children: label
              },
              id
            )) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-body", children: [
              tab === "network" && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "dsm-set-sec", children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-sec-h", children: [
                  t("installAcceleration"),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsm-set-kicker", children: "NETWORK" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsm-set-sec-d", children: t("settingsIntro") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-note", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconShield, { size: 14, strokeWidth: 1.6 }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: t("settingsNote") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-group", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-row", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-row-main", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-row-h", children: [
                        t("npmInstallMethod"),
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsm-set-tag", children: ".TGZ" })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsm-set-row-d", children: t("npmInstallDesc") })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-switch" + (npmOn ? " is-on" : ""),
                        role: "switch",
                        "aria-checked": npmOn,
                        "aria-label": t("npmInstallMethod"),
                        onClick: toggleNpm,
                        children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {})
                      }
                    )
                  ] }),
                  npmOn && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-config", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dsm-set-field-k", children: t("mirrorSource") }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-input", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                          "input",
                          {
                            type: "url",
                            value: draft.registry,
                            spellCheck: false,
                            "aria-label": t("mirrorSource"),
                            placeholder: NPMMIRROR_REGISTRY,
                            onChange: (event) => update({ registry: event.target.value })
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsm-set-input-suffix", children: "registry" })
                      ] })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dsm-set-presets", children: NPM_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-set-preset" + (draft.registry.trim() === preset.url ? " is-active" : ""),
                        onClick: () => update({ registry: preset.url }),
                        children: preset.label
                      },
                      preset.url
                    )) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "dsm-set-strategy", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                      "input",
                      {
                        type: "checkbox",
                        checked: draft.preferNpm,
                        onChange: (event) => update({ preferNpm: event.target.checked })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { children: [
                      t("preferNpm"),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: t("preferNpmHint") })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-group", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-row", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-row-main", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-row-h", children: [
                        t("githubInstallMethod"),
                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsm-set-tag", children: ".GIT" })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsm-set-row-d", children: t("githubInstallDesc") })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-switch" + (githubOn ? " is-on" : ""),
                        role: "switch",
                        "aria-checked": githubOn,
                        "aria-label": t("githubInstallMethod"),
                        onClick: toggleGithub,
                        children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {})
                      }
                    )
                  ] }),
                  githubOn && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dsm-set-config", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsm-set-row-d", children: t("githubAccelAutoHint") }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-test", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("button", { type: "button", className: "dsm-set-test-btn", disabled: testing, onClick: () => void runTest(), children: [
                    testing ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconRefresh, { size: 12, strokeWidth: 1.8, className: "dsm-spin" }) : null,
                    testing ? t("testing") : t("testConnection")
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dsm-set-test-result is-" + test.tone, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsm-set-dot" }),
                    test.text
                  ] }),
                  hostRegistry !== null && !npmOn && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "dsm-set-host", children: [
                    t("registryHost"),
                    "：",
                    hostRegistry
                  ] })
                ] })
              ] }),
              tab === "about" && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "dsm-set-sec dsm-about", children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-about-brand", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsm-about-mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconBrandMark, { size: 24 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("strong", { children: "DSH.SO" }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: t("brandSub") })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsm-about-desc", children: t("aboutDescription") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsm-about-ships", children: t("aboutShipsAs") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("dl", { className: "dsm-about-meta", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("dt", { children: t("aboutVersion") }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("dd", { children: [
                      "v",
                      MARKET_VERSION
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("dt", { children: t("aboutPackage") }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("code", { children: MARKET_PACKAGE }) })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-about-links", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("a", { href: withDshUtm(MARKET_WEBSITE), target: "_blank", rel: "noopener noreferrer", children: [
                    t("aboutWebsite"),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconExternal, { size: 11, strokeWidth: 1.7 })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("a", { href: MARKET_REPOSITORY, target: "_blank", rel: "noopener noreferrer", children: [
                    t("aboutRepository"),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconExternal, { size: 11, strokeWidth: 1.7 })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-about-feedback", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "dsm-about-feedback-h", children: t("aboutFeedbackTitle") }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "dsm-about-feedback-d", children: t("aboutFeedbackDesc") }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-about-links dsm-about-links--feedback", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                      "a",
                      {
                        href: `mailto:${MARKET_FEEDBACK_EMAIL}?subject=${encodeURIComponent(
                          t("aboutFeedbackMailSubject")
                        )}`,
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconMail, { size: 11, strokeWidth: 1.7 }),
                          t("aboutFeedbackEmail")
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("a", { href: MARKET_ISSUES_URL, target: "_blank", rel: "noopener noreferrer", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconIssue, { size: 11, strokeWidth: 1.7 }),
                      t("aboutFeedbackIssue")
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "dsm-set-note", children: [
                  t("aboutDataNote"),
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("a", { href: DATA_LICENSE_URL, target: "_blank", rel: "noopener noreferrer license", children: [
                    DATA_LICENSE_NAME,
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IconExternal, { size: 10, strokeWidth: 1.7 })
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "dsm-set-foot", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "dsm-set-foot-hint", children: tab === "network" ? t("saveHint") : "" }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "dsm-set-btn", onClick: onClose, children: tab === "network" ? t("cancel") : t("close") }),
              tab === "network" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "dsm-set-btn dsm-set-btn--primary", onClick: save, children: t("save") })
            ] })
          ]
        }
      ) });
    }

    // src/plugin/spec-title.ts
    function titleFromSpec(spec) {
      if (spec === null || spec === "") return null;
      const text = spec.trim();
      const hosted = /^(?:github|gitlab|bitbucket):([^#\s]+)/i.exec(text);
      if (hosted !== null && hosted[1] !== "") return hosted[1];
      const url = /^[a-z][a-z0-9+.-]*:\/\/([^#\s]+)/i.exec(text);
      if (url !== null) {
        const path = url[1].replace(/\.git$/, "").replace(/^www\./, "");
        return path === "" ? null : path;
      }
      const at = text.lastIndexOf("@");
      const name = at > 0 ? text.slice(0, at) : text;
      return name === "" ? null : name;
    }

    // src/plugin/panel.tsx
    var import_jsx_runtime16 = require("react/jsx-runtime");
    var BUNDLE_CACHE_TTL_MS = 3e4;
    var AUTO_CHECK_INTERVAL_MS = 60 * 60 * 1e3;
    function nextRequestId() {
      const uuid = globalThis.crypto?.randomUUID?.();
      if (typeof uuid === "string") return uuid;
      return `mkt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    }
    function npmPackageNameOf(spec) {
      if (/^(github:|https?:|git\+|git@|link:|file:|\.)/i.test(spec)) return null;
      if (spec.startsWith("@")) {
        const slash = spec.indexOf("/");
        if (slash < 2) return null;
        const at2 = spec.indexOf("@", slash);
        return at2 === -1 ? spec : spec.slice(0, at2);
      }
      const at = spec.lastIndexOf("@");
      return at > 0 ? spec.slice(0, at) : spec;
    }
    async function probeInstalled(controller, name) {
      let probe;
      try {
        probe = await apiGet("/probe-install", { name });
      } catch {
        return { state: "warn", message: t("probeUnavailable") };
      }
      if (!probe.installed) return { state: "fail", message: t("probePackageMissing") };
      if (!probe.manifest) return { state: "fail", message: t("probeManifestMissing") };
      if (!probe.direct) return { state: "warn", message: t("probeIndirect") };
      if (probe.missingPatches.length > 0) {
        return { state: "fail", message: t("probePatchMissing", { patches: probe.missingPatches.join(", ") }) };
      }
      if (probe.bundleDeclared) {
        let bundles;
        try {
          bundles = await controller.listBundles();
        } catch {
          return { state: "warn", message: t("probeUnavailable") };
        }
        const bundle = bundles.find((item) => item.name === name);
        if (bundle === void 0) return { state: "fail", message: t("probeBundleMissing") };
        if (bundle.error !== void 0) {
          return {
            state: "fail",
            message: t("probeBundleError", {
              msg: bundle.error.diagnostic ?? bundle.error.code ?? "unknown"
            })
          };
        }
        if (!bundle.enabled) return { state: "warn", message: t("probeDisabled") };
      }
      if (probe.issues.includes("main-missing")) return { state: "warn", message: t("probeMainMissing") };
      if (probe.issues.includes("bin-missing")) {
        return { state: "warn", message: t("probeBinMissing", { bins: probe.missingBins.join(", ") }) };
      }
      return { state: "ok", message: t("probePassed") };
    }
    var bundleCache = {
      value: null,
      at: 0,
      /**
       * @returns the cached list, or null when there is none or it is stale.
       */
      get() {
        if (this.value === null) return null;
        if (Date.now() - this.at > BUNDLE_CACHE_TTL_MS) return null;
        return this.value;
      },
      /**
       * @param list - the freshly read list.
       * @returns nothing.
       */
      set(list) {
        this.value = list;
        this.at = Date.now();
      }
    };
    var RAIL_KEY = "dsh-market-next:rail:v1";
    function readRailOpen() {
      try {
        return window.localStorage.getItem(RAIL_KEY) !== "closed";
      } catch {
        return true;
      }
    }
    var EMPTY_PANEL_INFO = (() => null);
    function MarketPanel({ controller, usePanelInfo, embedded = false }) {
      const [query, setQuery] = (0, import_react22.useState)(() => readHash().state);
      const [listToken, setListToken] = (0, import_react22.useState)(0);
      const [bundles, setBundles] = (0, import_react22.useState)([]);
      const [bundlesLoading, setBundlesLoading] = (0, import_react22.useState)(true);
      const [bundlesError, setBundlesError] = (0, import_react22.useState)(null);
      const [plainDeps, setPlainDeps] = (0, import_react22.useState)([]);
      const [plainEntries, setPlainEntries] = (0, import_react22.useState)([]);
      const [confirm, setConfirm] = (0, import_react22.useState)(null);
      const [working, setWorking] = (0, import_react22.useState)(null);
      const [toast, setToast] = (0, import_react22.useState)(null);
      const [detailEntry, setDetailEntry] = (0, import_react22.useState)(null);
      const [settings, setSettings] = (0, import_react22.useState)(
        () => typeof window === "undefined" ? DEFAULT_SETTINGS : loadSettings()
      );
      const [settingsOpen, setSettingsOpen] = (0, import_react22.useState)(false);
      const [language, setLanguage] = (0, import_react22.useState)(() => getLang());
      const themeMode = (0, import_react22.useSyncExternalStore)(subscribeThemeMode, getThemeMode, getThemeMode);
      const cycleTheme = (0, import_react22.useCallback)(() => setThemeMode(nextThemeMode(themeMode)), [themeMode]);
      const [installAccel, setInstallAccel] = (0, import_react22.useState)(null);
      const [installedNeedle, setInstalledNeedle] = (0, import_react22.useState)("");
      const [viewNeedle, setViewNeedle] = (0, import_react22.useState)("");
      const [searchDraft, setSearchDraft] = (0, import_react22.useState)(query.q);
      const [filtersOpen, setFiltersOpen] = (0, import_react22.useState)(false);
      const [railOpen, setRailOpen] = (0, import_react22.useState)(() => typeof window === "undefined" ? true : readRailOpen());
      const [hostRegistry, setHostRegistry] = (0, import_react22.useState)(null);
      const runList = (0, import_react22.useSyncExternalStore)(subscribeInstallRuns, installRunsSnapshot, installRunsSnapshot);
      const [openRun, setOpenRun] = (0, import_react22.useState)(null);
      const loadBundlesRef = (0, import_react22.useRef)(null);
      const lastAutoRefreshRef = (0, import_react22.useRef)(0);
      const subjectRef = (0, import_react22.useRef)(null);
      const { status, statusError, reloadStatus } = useStatus();
      const runtimeVersion = status?.dshVersion ?? bootReleaseVersion();
      const { state: listing, showMore, retry } = useListing(query, listToken);
      const { refreshing, refresh } = useRefresh();
      const favorites = useFavorites();
      const saved = useEntries(favorites.ids);
      const [allowUpdateCheck, setAllowUpdateCheck] = (0, import_react22.useState)(false);
      const updates = useUpdates({
        controller,
        bundles,
        enabled: query.view === "updates" || allowUpdateCheck
      });
      const selfUpdate = updates.items.find((item) => isSelfBundle(item.name)) ?? null;
      const sentinel = useInfiniteScroll({
        hasMore: listing.page !== null && listing.page.nextOffset !== null,
        loading: listing.loading,
        onReach: showMore
      });
      (0, import_react22.useEffect)(() => {
        writeHash(query);
      }, [query]);
      (0, import_react22.useEffect)(() => {
        try {
          window.localStorage.setItem(RAIL_KEY, railOpen ? "open" : "closed");
        } catch {
        }
      }, [railOpen]);
      (0, import_react22.useEffect)(() => subscribeHash((next) => setQuery(next)), []);
      (0, import_react22.useEffect)(() => {
        setSearchDraft(query.q);
      }, [query.q]);
      (0, import_react22.useEffect)(() => {
        if (query.view !== "market" || searchDraft === query.q) return void 0;
        const timer = window.setTimeout(() => {
          setQuery((current3) => ({ ...current3, view: "market", rank: false, q: searchDraft, offset: 0 }));
        }, 250);
        return () => window.clearTimeout(timer);
      }, [searchDraft, query.q, query.view]);
      (0, import_react22.useEffect)(() => {
        const off = controller.onInstallLog((chunk) => {
          const current3 = installRunsSnapshot();
          const target = typeof chunk.requestId === "string" && current3.some((run2) => run2.requestId === chunk.requestId) ? chunk.requestId : current3.find((run2) => run2.phase === "running")?.requestId;
          if (target === void 0) return;
          const run = getInstallRun(target);
          if (run === void 0) return;
          patchInstallRun(target, { log: appendChunk(run.log, chunk) });
        });
        return off;
      }, [controller]);
      const loadPlainDependencies = (0, import_react22.useCallback)(async () => {
        try {
          const data = await apiGet("/dependencies");
          setPlainDeps(Array.isArray(data?.dependencies) ? data.dependencies : []);
          setPlainEntries(Array.isArray(data?.entries) ? data.entries : []);
        } catch {
          setPlainDeps([]);
          setPlainEntries([]);
        }
      }, []);
      (0, import_react22.useEffect)(() => {
        let timer;
        const off = controller.onBundlesChanged(() => {
          if (timer !== void 0) window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            timer = void 0;
            void loadBundlesRef.current?.({ force: true });
            void loadPlainDependencies();
          }, 700);
        });
        return () => {
          off();
          if (timer !== void 0) window.clearTimeout(timer);
        };
      }, [controller, loadPlainDependencies]);
      const loadBundles = (0, import_react22.useCallback)(async (options = {}) => {
        const cached = bundleCache.get();
        if (options.force !== true && cached !== null) {
          setBundles(cached);
          setBundlesError(null);
          setBundlesLoading(false);
          return;
        }
        if (!controller.available) {
          setBundlesError(t("installedUnavailable"));
          setBundlesLoading(false);
          return;
        }
        setBundlesLoading(true);
        try {
          const list = await controller.listBundles();
          bundleCache.set(list);
          setBundles(list);
          setBundlesError(null);
        } catch (error) {
          setBundlesError(error instanceof Error ? error.message : String(error));
        } finally {
          setBundlesLoading(false);
        }
      }, [controller]);
      (0, import_react22.useEffect)(() => {
        loadBundlesRef.current = loadBundles;
      }, [loadBundles]);
      (0, import_react22.useEffect)(() => {
        if (bundleCache.get() !== null) {
          void loadBundles();
          return void 0;
        }
        const timer = window.setTimeout(() => void loadBundles(), 400);
        return () => window.clearTimeout(timer);
      }, [loadBundles]);
      (0, import_react22.useEffect)(() => {
        if (query.view === "installed") {
          void loadBundles({ force: true });
          void loadPlainDependencies();
        }
      }, [query.view, loadBundles, loadPlainDependencies]);
      (0, import_react22.useEffect)(() => {
        void loadPlainDependencies();
      }, [loadPlainDependencies]);
      (0, import_react22.useEffect)(() => {
        if ((status?.count ?? 0) > 0) void loadPlainDependencies();
      }, [status?.count, loadPlainDependencies]);
      (0, import_react22.useEffect)(() => {
        if (allowUpdateCheck || bundlesLoading || bundles.length === 0) return void 0;
        const timer = window.setTimeout(() => setAllowUpdateCheck(true), 2500);
        return () => window.clearTimeout(timer);
      }, [allowUpdateCheck, bundlesLoading, bundles.length]);
      const mountedAt = (0, import_react22.useRef)(typeof performance === "undefined" ? 0 : performance.now());
      const reported = (0, import_react22.useRef)({ page: false, bundles: false, paint: false });
      (0, import_react22.useEffect)(() => {
        if (listing.page === null || reported.current.page) return;
        reported.current.page = true;
        apiPerf("firstPage", performance.now() - mountedAt.current, `${listing.loaded.length} rows`);
      }, [listing.page, listing.loaded.length]);
      (0, import_react22.useEffect)(() => {
        if (bundlesLoading || reported.current.bundles) return;
        reported.current.bundles = true;
        apiPerf("bundles", performance.now() - mountedAt.current, `${bundles.length} bundles`);
      }, [bundlesLoading, bundles.length]);
      (0, import_react22.useEffect)(() => {
        if (reported.current.paint) return;
        reported.current.paint = true;
        requestAnimationFrame(() => apiPerf("paint", performance.now() - mountedAt.current));
      }, []);
      const change = (0, import_react22.useCallback)((patch) => {
        setQuery((current3) => ({ ...current3, ...patch }));
      }, []);
      const openEntry = (0, import_react22.useCallback)((entry) => {
        setDetailEntry(entry);
        setQuery((current3) => ({ ...current3, peekId: entry.id }));
      }, []);
      const closeEntry = (0, import_react22.useCallback)(() => {
        setDetailEntry(null);
        setQuery((current3) => ({ ...current3, peekId: "" }));
      }, []);
      const openEntryById = (0, import_react22.useCallback)((id) => {
        setDetailEntry(null);
        setQuery((current3) => ({ ...current3, peekId: id }));
      }, []);
      (0, import_react22.useEffect)(() => {
        const wanted = query.peekId;
        if (wanted === "") return void 0;
        if (detailEntry !== null && detailEntry.id === wanted) return void 0;
        let cancelled = false;
        apiGet("/entry", { id: wanted }).then((entry) => {
          if (!cancelled) setDetailEntry(entry);
        }).catch(() => {
          if (!cancelled) change({ peekId: "" });
        });
        return () => {
          cancelled = true;
        };
      }, [query.peekId, detailEntry, change]);
      const report2 = (0, import_react22.useCallback)((result, action) => {
        setToast(describeResult(result, action));
      }, []);
      const patchRun = (0, import_react22.useCallback)((requestId, patch) => {
        patchInstallRun(requestId, patch);
      }, []);
      const forgetRun = (0, import_react22.useCallback)((requestId) => {
        forgetInstallRun(requestId);
      }, []);
      const cancelRun = (0, import_react22.useCallback)(
        (requestId) => {
          const run = getInstallRun(requestId);
          if (run === void 0 || run.phase !== "running") return;
          patchRun(requestId, { cancelling: true });
          void (async () => {
            try {
              const outcome = await controller.cancelInstall(run.requestId);
              patchRun(run.requestId, {
                cancelling: false,
                ...outcome.status === "cancelled" ? { phase: "cancelled" } : {}
              });
              if (outcome.status === "too-late") {
                setToast({ text: t("installCancelTooLate"), tone: "warn" });
              }
            } catch (error) {
              patchRun(run.requestId, { cancelling: false });
              setToast({ text: t("installFailed", { msg: reasonOf(error) }), tone: "danger" });
            }
          })();
        },
        [controller, patchRun]
      );
      const askInstall = (0, import_react22.useCallback)((entry) => {
        if (entry.installSpec === null) return;
        setInstallAccel({ registry: settings.registry, proxy: settings.proxy });
        subjectRef.current = {
          title: entry.displayName || entry.name || entry.alias,
          description: blurbOf(entry).text,
          version: versionOf(entry.install ?? entry.installSpec),
          spec: entry.installSpec,
          ecosystem: isEcosystem(entry)
        };
        setConfirm({
          kind: "install",
          title: entry.name || entry.alias,
          spec: entry.installSpec,
          risk: entry.riskLevel,
          health: entry.healthStatus,
          source: entry.source,
          ecosystem: isEcosystem(entry)
        });
      }, [settings]);
      const installRank = (0, import_react22.useCallback)((rankEntry) => {
        const spec = rankEntry.installSpec;
        if (typeof spec !== "string" || spec === "") return;
        setInstallAccel({ registry: settings.registry, proxy: settings.proxy });
        subjectRef.current = {
          title: rankEntry.title !== "" ? rankEntry.title : rankEntry.name,
          description: blurbOf(rankEntry).text,
          version: versionOf(spec),
          spec,
          ecosystem: /ecosystem/i.test(rankEntry.levelLabel ?? "")
        };
        setConfirm({
          kind: "install",
          title: rankEntry.name,
          spec,
          risk: rankEntry.riskLevel ?? "unknown",
          health: rankEntry.healthStatus ?? "ok",
          source: rankEntry.source ?? rankEntry.repository,
          ecosystem: /ecosystem/i.test(rankEntry.levelLabel ?? "")
        });
      }, [settings]);
      const askUpdate = (0, import_react22.useCallback)((name, from, to) => {
        setConfirm({ kind: "update", title: name, from, to });
      }, []);
      const askRemove = (0, import_react22.useCallback)((bundle) => {
        if (isSelfBundle(bundle.name)) {
          setToast({ text: t("cannotUninstallSelf"), tone: "warn" });
          return;
        }
        setConfirm({ kind: "remove", title: bundle.name, linked: isLinked(bundle), target: linkedTarget(bundle) });
      }, []);
      const runInstall = (0, import_react22.useCallback)(
        async (spec, approvedBuilds, packageName) => {
          const accel = installAccel ?? { registry: settings.registry, proxy: settings.proxy };
          setWorking(spec);
          const requestId = nextRequestId();
          const subject = subjectRef.current;
          const known = subject?.spec === spec;
          const title = titleFromSpec(spec) ?? (known ? subject.title : spec);
          startInstallRun({
            // The spec decides the title: it is the thing being installed, and it reads as
            // `author/plugin`, matching the command line beside it.
            title,
            marketName: known && subject.title !== title ? subject.title : null,
            description: known ? subject.description : "",
            version: known ? subject.version : null,
            spec,
            requestId,
            phase: "running",
            log: "",
            error: null,
            cancelling: false,
            ecosystem: subject?.ecosystem ?? false
          });
          setOpenRun(requestId);
          let target = spec;
          try {
            const isGithub = spec.toLowerCase().startsWith("github:");
            if (isGithub && (settings.preferNpm || accel.proxy.trim() !== "")) {
              patchRun(requestId, { resolving: true });
              try {
                const probe = await apiGet(
                  "/install-target",
                  {
                    spec,
                    registry: registryOption(accel.registry) ?? "",
                    proxy: accel.proxy
                  }
                );
                if (settings.preferNpm && typeof probe.npmSpec === "string" && probe.npmSpec !== "") {
                  target = probe.npmSpec;
                  patchRun(requestId, { viaNpm: true });
                } else if (typeof probe.tarball === "string" && probe.tarball !== "") {
                  target = probe.tarball;
                  patchRun(requestId, { viaProxy: true });
                }
              } catch {
              } finally {
                patchRun(requestId, { resolving: false });
              }
            }
            const result = await controller.install(target, {
              approvedBuilds,
              requestId,
              registry: registryOption(accel.registry)
            });
            if (result.application === "failed" && (result.pendingBuilds?.length ?? 0) > 0) {
              const scripts = result.pendingBuilds ?? [];
              patchRun(requestId, { phase: "failed", error: null });
              setOpenRun(null);
              setConfirm({
                kind: "pending-builds",
                title: spec,
                scripts,
                retry: () => void runInstall(spec, scripts, packageName)
              });
              return;
            }
            report2(result, `Install ${spec}`);
            const failed = result.application === "failed";
            patchRun(requestId, {
              phase: result.application === "cancelled" ? "cancelled" : failed ? "failed" : "done",
              error: failed ? result.error?.diagnostic ?? result.error?.code ?? null : null,
              cancelling: false
            });
            await loadBundles({ force: true });
            void loadPlainDependencies();
            if (failed) {
              reportInstall({
                spec: target,
                name: result.bundle ?? packageName ?? npmPackageNameOf(target),
                ok: false,
                // The Host truncates this and turns the home directory into `~`.
                error: result.error?.diagnostic ?? result.error?.code ?? result.application
              });
            } else if (result.application !== "cancelled") {
              reportInstall({
                spec: target,
                name: result.bundle ?? packageName ?? npmPackageNameOf(target),
                ok: true,
                // v2: only the installed copy's version may vote; the spec's target is
                // not a substitute, so a missing observation is reported as unknown.
                version: result.version ?? null
              });
            }
            if (!failed && result.application !== "cancelled") {
              const probeName = packageName ?? result.bundle ?? npmPackageNameOf(target);
              if (probeName !== null && probeName !== "") {
                const probe = await probeInstalled(controller, probeName);
                patchRun(requestId, { probe });
                if (probe.state === "fail") setToast({ text: probe.message, tone: "danger" });
              }
            }
          } catch (error) {
            const message = reasonOf(error);
            setToast({ text: t("installFailed", { msg: message }), tone: "danger" });
            patchRun(requestId, { phase: "failed", error: message, cancelling: false });
            reportInstall({
              spec: target,
              name: packageName ?? npmPackageNameOf(target),
              ok: false,
              error: message
            });
          } finally {
            setWorking(null);
          }
        },
        [controller, installAccel, loadBundles, patchRun, report2, settings]
      );
      const runUpdate = (0, import_react22.useCallback)(
        async (name, version) => {
          setWorking(name);
          try {
            const outcome = await controller.updateBundle(name, version);
            report2(outcome.result, `Update ${name}`);
            if (outcome.result.application === "failed") {
              reportInstall({
                spec: `${name}@${version}`,
                name: outcome.result.bundle ?? name,
                ok: false,
                error: outcome.result.error?.diagnostic ?? outcome.result.error?.code ?? "failed"
              });
            } else if (outcome.result.application !== "cancelled") {
              reportInstall({
                spec: `${name}@${version}`,
                name: outcome.result.bundle ?? name,
                ok: true,
                // The manager reports the replaced copy's version; the requested one is
                // the target and must not stand in for it.
                version: outcome.result.version ?? null
              });
            }
            if (outcome.result.application !== "failed") updates.dismiss(name);
            await loadBundles({ force: true });
          } catch (error) {
            setToast({ text: t("changeFailed", { msg: reasonOf(error) }), tone: "danger" });
          } finally {
            setWorking(null);
          }
        },
        [controller, loadBundles, report2, updates]
      );
      const runRemove = (0, import_react22.useCallback)(
        async (name) => {
          setWorking(name);
          try {
            report2(await controller.remove(name), `Uninstall ${name}`);
            void loadPlainDependencies();
            await loadBundles({ force: true });
          } catch (error) {
            setToast({ text: t("uninstallFailed", { msg: reasonOf(error) }), tone: "danger" });
          } finally {
            setWorking(null);
          }
        },
        [controller, loadBundles, report2]
      );
      const runToggle = (0, import_react22.useCallback)(
        async (bundle, enabled) => {
          if (isSelfBundle(bundle.name)) {
            setToast({ text: t("cannotDisableSelf"), tone: "warn" });
            return;
          }
          setWorking(bundle.name);
          setBundles((current3) => current3.map((item) => item.name === bundle.name ? { ...item, enabled } : item));
          try {
            report2(await controller.setEnabled(bundle.name, enabled), `${enabled ? "Enable" : "Disable"} ${bundle.name}`);
          } catch (error) {
            setBundles((current3) => current3.map((item) => item.name === bundle.name ? { ...item, enabled: !enabled } : item));
            setToast({ text: t("changeFailed", { msg: reasonOf(error) }), tone: "danger" });
          } finally {
            setWorking(null);
            await loadBundles({ force: true });
          }
        },
        [controller, loadBundles, report2]
      );
      const confirmNow = (0, import_react22.useCallback)(
        async (_accepted, spec, packageName) => {
          const request = confirm;
          if (request === null) return;
          setConfirm(null);
          if (request.kind === "add") {
            if (spec !== void 0 && spec !== "") await runInstall(spec);
          } else if (request.kind === "install") await runInstall(request.spec, void 0, packageName ?? null);
          else if (request.kind === "remove") await runRemove(request.title);
          else if (request.kind === "update") await runUpdate(request.title, request.to);
          else request.retry();
        },
        [confirm, runInstall, runRemove, runUpdate]
      );
      const doRefresh = (0, import_react22.useCallback)(
        async (force, silent = false) => {
          const outcome = await refresh(force);
          if (outcome === null) return;
          reloadStatus();
          setListToken((value) => value + 1);
          retry();
          const note = outcome.notModified === true ? t("noteCurrent") : outcome.mode === "delta" ? t("noteDelta") : t("noteFull");
          if (silent && outcome.notModified === true) return;
          setToast({
            text: t("indexRefreshed", { note, count: outcome.count.toLocaleString() }),
            tone: "ok"
          });
        },
        [refresh, reloadStatus, retry]
      );
      const autoRefresh = (0, import_react22.useCallback)(() => {
        if (document.visibilityState !== "visible") return;
        if (!catalogueNeedsRefresh(status?.savedAt ?? 0)) return;
        lastAutoRefreshRef.current = Date.now();
        void doRefresh(false, true);
      }, [doRefresh, status]);
      (0, import_react22.useEffect)(() => {
        const timer = window.setInterval(autoRefresh, AUTO_CHECK_INTERVAL_MS);
        return () => window.clearInterval(timer);
      }, [autoRefresh]);
      const staleCheckedRef = (0, import_react22.useRef)(null);
      (0, import_react22.useEffect)(() => {
        if (status === null) return;
        const requested = status.language?.requested;
        if (typeof requested === "string" && requested !== language) return;
        if (staleCheckedRef.current === language) return;
        staleCheckedRef.current = language;
        if (status.stale || catalogueNeedsRefresh(status.savedAt)) {
          autoRefresh();
          return;
        }
        if (status.language?.fallback === true && document.visibilityState === "visible") {
          void doRefresh(false, true);
        }
      }, [autoRefresh, doRefresh, status, language]);
      (0, import_react22.useEffect)(() => {
        const onVisible = () => {
          if (document.visibilityState !== "visible") return;
          if (Date.now() - lastAutoRefreshRef.current < CATALOGUE_REFRESH_AGE_MS) return;
          autoRefresh();
        };
        document.addEventListener("visibilitychange", onVisible);
        return () => document.removeEventListener("visibilitychange", onVisible);
      }, [autoRefresh]);
      const readPanelInfo = typeof usePanelInfo === "function" ? usePanelInfo : EMPTY_PANEL_INFO;
      const activePanelId = readPanelInfo((info) => info.activePanelId);
      (0, import_react22.useEffect)(() => {
        if (activePanelId !== null && typeof activePanelId !== "string") return;
        setPanelActive(activePanelId === PANEL_ID);
      }, [activePanelId]);
      const bundleForEntry = (0, import_react22.useCallback)(
        (entry) => findBundleForSpec(bundles, entry.installSpec),
        [bundles]
      );
      const plainByName = (0, import_react22.useMemo)(() => {
        const bundleNames = new Set(bundles.map((bundle) => bundle.name));
        const map = /* @__PURE__ */ new Map();
        for (const dependency of plainDeps) {
          if (!bundleNames.has(dependency.name)) map.set(dependency.name.toLowerCase(), dependency);
        }
        return map;
      }, [bundles, plainDeps]);
      const plainCatalogue = (0, import_react22.useMemo)(
        () => plainEntries.map((entry) => {
          const dependency = plainByName.get(packageNameOfEntry(entry));
          return dependency === void 0 ? null : { entry, version: dependency.version };
        }).filter((row) => row !== null),
        [plainByName, plainEntries]
      );
      const stateForEntry = (0, import_react22.useCallback)(
        (entry) => {
          const bundle = bundleForEntry(entry);
          if (bundle !== void 0) return installStateOf(bundle);
          const dependency = plainByName.get(packageNameOfEntry(entry));
          return dependency === void 0 ? { status: "not-installed" } : { status: "installed-plain", version: dependency.version ?? void 0, dependency };
        },
        [bundleForEntry, plainByName]
      );
      const featuredState = useFeatured();
      const [rankBoard, setRankBoard] = (0, import_react22.useState)("all");
      const rankState = useRank(rankBoard, true);
      const showFeatured = query.view === "market" && !query.rank && query.q === "" && query.domains.length === 0 && featuredState.entries.length > 0;
      const heroEntry = featuredState.entries[0] ?? null;
      const spotEntries = featuredState.entries.slice(1, 3);
      const latestByBundle = (0, import_react22.useMemo)(() => {
        const map = /* @__PURE__ */ new Map();
        for (const item of updates.items) map.set(item.name, item.latest);
        return map;
      }, [updates.items]);
      const latestFor = (0, import_react22.useCallback)(
        (entry) => {
          const bundle = bundleForEntry(entry);
          if (bundle === void 0) return null;
          return latestByBundle.get(bundle.name) ?? null;
        },
        [bundleForEntry, latestByBundle]
      );
      const askUpdateEntry = (0, import_react22.useCallback)(
        (entry) => {
          const bundle = bundleForEntry(entry);
          if (bundle === void 0 || bundle.version === void 0) return;
          const latest = latestByBundle.get(bundle.name);
          if (latest === void 0) return;
          askUpdate(bundle.name, bundle.version, latest);
        },
        [askUpdate, bundleForEntry, latestByBundle]
      );
      const runSummaries = [...runList].filter((run) => run.phase === "running").concat(runList.filter((run) => run.phase !== "running")).map((run) => ({ requestId: run.requestId, title: run.title, spec: run.spec, phase: run.phase }));
      const changeLanguage = (0, import_react22.useCallback)((next) => {
        setLang(next);
        saveLang(next);
        setLanguage(next);
      }, []);
      (0, import_react22.useEffect)(() => {
        const open = detailEntry;
        if (open === null) return void 0;
        let cancelled = false;
        apiGet("/entry", { id: open.id }).then((fresh) => {
          if (cancelled) return;
          setDetailEntry((current3) => current3 !== null && current3.id === fresh.id ? fresh : current3);
        }).catch(() => {
        });
        return () => {
          cancelled = true;
        };
      }, [language]);
      const activeDomain = query.domains.length === 1 ? query.domains[0] ?? null : null;
      const activeNav = query.view === "installed" ? "installed" : query.view === "updates" ? "updates" : query.view === "favorites" ? "favorites" : query.rank ? "rank" : isWorkbench(query) ? "workbench" : "discover";
      const installedCount = bundles.filter((bundle) => bundle.installed).length + plainCatalogue.length;
      const installedOverrides = bundles.reduce((total2, bundle) => total2 + bundle.overrides.length, 0);
      const generatedAt = status?.generatedAt ?? null;
      const total = listing.page?.total ?? status?.count ?? 0;
      const filterCount = activeFilterCount(query);
      const domainFacets = (0, import_react22.useMemo)(() => orderDomains(status?.facets?.domains ?? []), [status]);
      const navigate = (0, import_react22.useCallback)((key) => {
        if (key === "discover") {
          setQuery((current3) => ({
            ...current3,
            ...emptyFilters(),
            view: "market",
            rank: false,
            q: "",
            peekId: ""
          }));
          setSearchDraft("");
          setFiltersOpen(false);
          return;
        }
        if (key === "workbench") {
          setQuery((current3) => ({
            ...current3,
            ...emptyFilters(),
            view: "market",
            rank: false,
            q: "",
            peekId: "",
            domains: [WORKBENCH_DOMAIN]
          }));
          setSearchDraft("");
          setFiltersOpen(false);
          return;
        }
        if (key === "rank") {
          setQuery((current3) => ({ ...current3, view: "market", rank: true, author: "", offset: 0 }));
          return;
        }
        setQuery((current3) => ({ ...current3, view: key, rank: false, author: "", offset: 0 }));
      }, []);
      const searchValue = query.view === "installed" ? installedNeedle : query.view === "favorites" || query.view === "updates" ? viewNeedle : searchDraft;
      const searchPlaceholder = query.view === "installed" ? t("searchInstalled") : query.view === "favorites" ? t("searchFavorites") : query.view === "updates" ? t("searchUpdates") : t("searchPlaceholderWide");
      const onSearchChange = (value) => {
        if (query.author !== "") {
          setQuery((current3) => ({ ...current3, author: "", peekId: "", offset: 0 }));
        }
        if (query.view === "installed") setInstalledNeedle(value);
        else if (query.view === "favorites" || query.view === "updates") setViewNeedle(value);
        else setSearchDraft(value);
      };
      const localNeedle = viewNeedle.trim().toLowerCase();
      const savedVisible = localNeedle === "" ? saved.entries : saved.entries.filter(
        (entry) => (nameOf(entry) + " " + entry.description + " " + (entry.summary?.text ?? "") + " " + entry.alias).toLowerCase().includes(localNeedle)
      );
      const updatesVisible = localNeedle === "" ? updates.items : updates.items.filter((item) => item.name.toLowerCase().includes(localNeedle));
      const missingSaved = !saved.loading && saved.entries.length < favorites.count;
      const sectionTitle = query.q !== "" ? t("searchResults") : activeDomain === null ? t("allPlugins") : domainLabel(activeDomain);
      const savedClock = status !== null && status.savedAt > 0 ? (() => {
        const date = new Date(status.savedAt);
        return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
      })() : null;
      const workbenchHint = isWorkbench(query) ? t("navWorkbenchHint") + " · " : "";
      const sectionMeta = workbenchHint + t("pluginCount", { n: total.toLocaleString() }) + " · " + (generatedAt === null ? t("noDataYet") : t("indexOf", { date: generatedAt.slice(0, 10) })) + (savedClock === null ? "" : " · " + t("dataUpdatedAt", { time: savedClock }));
      const sortValue = SORT_CHOICES.some((choice) => choice.id === query.sort) ? query.sort : "quality";
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
        "div",
        {
          className: "dsh-market-next dsh-market-next--app" + (embedded ? " dsh-market-next--embedded" : "") + (railOpen ? "" : " dsh-market-next--rail-collapsed"),
          "data-dshm-theme": themeMode === "system" ? void 0 : themeMode,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              MarketRail,
              {
                active: activeNav,
                onNavigate: navigate,
                collapsed: !railOpen,
                onToggle: () => setRailOpen((open) => !open),
                installedCount,
                updateCount: updates.checked ? updates.items.length : null,
                favoriteCount: favorites.count,
                domains: domainFacets,
                activeDomain,
                onDomain: (domain) => {
                  setQuery((current3) => ({
                    ...current3,
                    view: "market",
                    rank: false,
                    domains: domain === null ? [] : [domain],
                    offset: 0
                  }));
                  setFiltersOpen(false);
                },
                total: status?.count ?? total,
                generatedAt,
                entryCount: status?.count ?? null,
                spdx: status?.spdx ?? null
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("main", { className: "dsm-main", children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                MarketTopBar,
                {
                  value: searchValue,
                  placeholder: searchPlaceholder,
                  onChange: onSearchChange,
                  onAdd: () => {
                    setInstallAccel(null);
                    setConfirm({ kind: "add", title: t("addPluginTitle") });
                  },
                  onSettings: () => {
                    setSettingsOpen(true);
                    void controller.registries().then(
                      (info) => setHostRegistry(info.resolved ?? info.registry),
                      () => setHostRegistry(null)
                    );
                  },
                  publishHref: withDshUtm(PUBLISH_URL),
                  onHome: () => navigate("discover"),
                  themeMode,
                  onCycleTheme: cycleTheme,
                  language,
                  onToggleLanguage: () => changeLanguage(language === "zh" ? "en" : "zh"),
                  selfVersion: selfUpdate?.latest ?? null,
                  onUpdateSelf: () => {
                    if (selfUpdate !== null) askUpdate(selfUpdate.name, selfUpdate.installed, selfUpdate.latest);
                  },
                  mobileNav: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(MarketMobileNav, { active: activeNav, onNavigate: navigate }),
                  children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(InstallQueue, { runs: runSummaries, onOpenRun: setOpenRun, onCancelRun: cancelRun })
                }
              ),
              query.author !== "" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                AuthorPage,
                {
                  author: query.author,
                  stateFor: stateForEntry,
                  latestFor,
                  isFavorite: favorites.has,
                  onToggleFavorite: favorites.toggle,
                  onOpenEntry: openEntry,
                  onInstall: askInstall,
                  onUpdate: askUpdateEntry,
                  onBack: () => setQuery((current3) => ({ ...current3, author: "", peekId: "", offset: 0 })),
                  generatedAt,
                  attribution: status?.attribution ?? null,
                  spdx: status?.spdx ?? null
                }
              ) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-scroll", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-content", children: [
                toast !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
                  "div",
                  {
                    className: "dsh-market-next__notice dsh-market-next__notice--" + toast.tone,
                    role: "status",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: toast.text }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "dsh-market-next__dismiss", "aria-label": t("dismiss"), onClick: () => setToast(null), children: "×" })
                    ]
                  }
                ),
                statusError !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsh-market-next__notice dsh-market-next__notice--danger", role: "alert", children: t("apiUnreachable", { msg: statusError }) }),
                query.view === "installed" && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-view-head", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { className: "dsm-list-title", children: t("navInstalled") }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "dsm-list-meta", children: t("installedSummary", { n: installedCount, o: installedOverrides }) })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-view-head-actions", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-iconbtn",
                        onClick: () => {
                          void loadBundles({ force: true });
                          void loadPlainDependencies();
                        },
                        title: t("refreshList"),
                        "aria-label": t("refreshList"),
                        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(IconRefresh, { size: 16, strokeWidth: 1.6 })
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                    InstalledView,
                    {
                      bundles,
                      plain: plainCatalogue,
                      onOpenPlain: openEntry,
                      loading: bundlesLoading,
                      error: bundlesError,
                      onToggle: (bundle, enabled) => void runToggle(bundle, enabled),
                      onRemove: askRemove,
                      onInspect: (bundle) => {
                        const entry = listing.loaded.find(
                          (item) => item.installSpec !== null && findBundleForSpec([bundle], item.installSpec) !== void 0
                        );
                        if (entry !== void 0) openEntry(entry);
                        else setToast({ text: t("notInIndex", { name: bundle.name }), tone: "warn" });
                      },
                      onReload: () => {
                        void loadBundles({ force: true });
                        void loadPlainDependencies();
                      },
                      onBrowse: () => navigate("discover"),
                      needle: installedNeedle,
                      working
                    }
                  )
                ] }),
                query.view === "updates" && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                    UpdatesView,
                    {
                      items: updatesVisible,
                      checking: updates.checking,
                      checked: updates.checked,
                      error: updates.error,
                      onCheck: updates.check,
                      onUpdate: (item) => askUpdate(item.name, item.installed, item.latest),
                      working
                    }
                  ),
                  updatesVisible.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "dsm-muted", children: t("updatesGitNote") })
                ] }),
                query.view === "favorites" && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-view-head", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { className: "dsm-list-title", children: t("favoritesTitle") }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "dsm-list-meta", children: [
                      t("pluginCount", { n: savedVisible.length }),
                      " · ",
                      t("favoritesSubtitle")
                    ] })
                  ] }) }),
                  saved.loading && savedVisible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-grid", children: Array.from({ length: 3 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(SkeletonMarketCard, {}, index)) }) : savedVisible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-empty", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "dsm-empty-title", children: t("favoritesEmptyTitle") }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "dsm-empty-text", children: localNeedle === "" ? t("favoritesEmptyText") : t("noMatch") }),
                    localNeedle === "" && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--black", onClick: () => navigate("discover"), children: t("browseMarket") })
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-grid", children: savedVisible.map((entry) => {
                    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                      MarketCard,
                      {
                        entry,
                        state: stateForEntry(entry),
                        latest: latestFor(entry),
                        favorite: favorites.has(entry.id),
                        onOpen: () => openEntry(entry),
                        onToggleFavorite: () => favorites.toggle(entry.id),
                        onInstall: () => askInstall(entry),
                        onUpdate: () => askUpdateEntry(entry),
                        runtimeVersion
                      },
                      entry.id
                    );
                  }) }),
                  saved.error !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "dsm-muted", children: t("favoritesFailed", { msg: saved.error }) }),
                  missingSaved && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "dsm-muted", children: t("favoritesMissing") })
                ] }),
                query.view === "market" && query.rank && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-view-head", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { className: "dsm-list-title", children: t("navRank") }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "dsm-list-meta", children: [
                        t("pluginCount", { n: rankState.total }),
                        " · ",
                        t("rankFeedHint")
                      ] })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-view-head-actions", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-iconbtn",
                        disabled: rankState.loading,
                        title: rankState.loading ? t("refreshing") : t("refreshList"),
                        "aria-label": t("refreshList"),
                        onClick: rankState.retry,
                        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(IconRefresh, { size: 16, strokeWidth: 1.6 })
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsh-market-next__pills", role: "tablist", "aria-label": t("rankBoard"), children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": rankBoard === "all",
                        className: "dsh-market-next__pill" + (rankBoard === "all" ? " dsh-market-next__pill--active" : ""),
                        onClick: () => setRankBoard("all"),
                        children: t("all")
                      }
                    ),
                    orderBoards(rankState.boards).map((board) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                      "button",
                      {
                        type: "button",
                        role: "tab",
                        "aria-selected": rankBoard === board.id,
                        className: "dsh-market-next__pill" + (rankBoard === board.id ? " dsh-market-next__pill--active" : ""),
                        title: board.title,
                        onClick: () => setRankBoard(board.id),
                        children: board.title === "" ? board.id : board.title
                      },
                      board.id
                    ))
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                    RankView,
                    {
                      entries: rankState.entries,
                      labels: rankState.labels,
                      loading: rankState.loading,
                      error: rankState.error,
                      hasMore: rankState.hasMore,
                      onLoadMore: rankState.loadMore,
                      onOpen: (rankEntry) => openEntryById(rankEntry.id),
                      onInstall: (rankEntry) => installRank(rankEntry),
                      onRetry: rankState.retry
                    }
                  )
                ] }),
                query.view === "market" && !query.rank && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
                  !showFeatured && featuredState.loading && query.q === "" && query.domains.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-hero-grid", "aria-hidden": "true", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("section", { className: "dsm-hero dsm-hero--skeleton", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-hero-body", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: 150, height: 12 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: "68%", height: 38, marginTop: 22 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: 170, height: 38, marginTop: 26 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: "80%", height: 13, marginTop: 24 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: "58%", height: 13, marginTop: 8 } }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-dark", style: { width: 172, height: 38, marginTop: "auto" } })
                    ] }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-spots", children: [0, 1].map((index) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-spot", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-spot-top", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-tile" }),
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-spot-id", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-line", style: { width: "56%", display: "block" } }),
                          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-line", style: { width: "38%", display: "block", marginTop: 8, height: 8 } })
                        ] })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { marginTop: 18 }, children: [
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-line", style: { width: "100%", display: "block" } }),
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-skel dsm-skel-line", style: { width: "76%", display: "block", marginTop: 8 } })
                      ] })
                    ] }, index)) })
                  ] }),
                  showFeatured && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-featured-head", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsm-eyebrow", children: t("featuredPick") }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
                        "button",
                        {
                          type: "button",
                          className: "dsm-link",
                          disabled: featuredState.loading,
                          onClick: featuredState.refresh,
                          title: t("featuredShuffleHint"),
                          children: [
                            t("featuredShuffle"),
                            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                              IconRefresh,
                              {
                                className: featuredState.loading ? "dsh-market-next__spin" : void 0,
                                size: 11,
                                strokeWidth: 1.8
                              }
                            )
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-hero-grid", children: [
                      heroEntry !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                        FeatureHero,
                        {
                          entry: heroEntry,
                          state: stateForEntry(heroEntry),
                          latest: latestFor(heroEntry),
                          onOpen: () => openEntry(heroEntry),
                          onInstall: () => askInstall(heroEntry),
                          onUpdate: () => askUpdateEntry(heroEntry)
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-spots", children: spotEntries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                        FeatureSpot,
                        {
                          entry,
                          state: stateForEntry(entry),
                          latest: latestFor(entry),
                          onOpen: () => openEntry(entry),
                          onInstall: () => askInstall(entry),
                          onUpdate: () => askUpdateEntry(entry),
                          runtimeVersion
                        },
                        entry.id
                      )) })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(ListHeader, { title: sectionTitle, meta: sectionMeta, flush: !showFeatured, children: [
                    activeDomain !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "dsm-link", onClick: () => change({ domains: [], offset: 0 }), children: t("clearFilters") }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "dsm-cat-tool", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("label", { className: "dsm-tool-label", htmlFor: "dsm-cat-select", children: t("category") }),
                      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "dsm-select", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
                          "select",
                          {
                            id: "dsm-cat-select",
                            value: activeDomain ?? "all",
                            onChange: (event) => {
                              const value = event.target.value;
                              change({
                                view: "market",
                                rank: false,
                                domains: value === "all" ? [] : [value],
                                offset: 0
                              });
                            },
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "all", children: t("allPlugins") }),
                              domainFacets.map((domain) => {
                                const id = String(domain.id);
                                return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: id, children: id === "" ? t("uncategorized") : domainLabel(id) }, id);
                              })
                            ]
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(IconChevronDown, { size: 13, strokeWidth: 1.8 })
                      ] })
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-iconbtn",
                        disabled: refreshing,
                        "aria-label": refreshing ? t("refreshing") : t("refreshData"),
                        title: refreshing ? t("refreshing") : t("refreshData"),
                        onClick: () => void doRefresh(false),
                        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                          IconRefresh,
                          {
                            className: refreshing ? "dsm-spin" : void 0,
                            size: 16,
                            strokeWidth: 1.6
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "dsm-iconbtn" + (filterCount > 0 ? " is-active" : ""),
                        "aria-expanded": filtersOpen,
                        "aria-label": t("filters"),
                        title: filterCount > 0 ? t("filters") + " · " + String(filterCount) : t("filters"),
                        onClick: () => setFiltersOpen((open) => !open),
                        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(IconFilter, { size: 16, strokeWidth: 1.6 })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                      SortSelect,
                      {
                        value: sortValue,
                        onChange: (sort) => change({ sort, sortExplicit: true, offset: 0 })
                      }
                    )
                  ] }),
                  filtersOpen && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                    FilterPanel,
                    {
                      query,
                      onChange: change,
                      onReset: () => change(emptyFilters()),
                      onRefresh: () => void doRefresh(false),
                      refreshing
                    }
                  ),
                  listing.error !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsh-market-next__notice dsh-market-next__notice--danger", role: "alert", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: t("indexReadFailed", { msg: listing.error }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "dsh-market-next__button", onClick: retry, children: t("retry") })
                  ] }),
                  listing.loading && listing.loaded.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-grid", "aria-hidden": "true", children: Array.from({ length: 6 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(SkeletonMarketCard, {}, index)) }),
                  !listing.loading && listing.loaded.length === 0 && listing.error === null && /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "dsm-empty", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "dsm-empty-title", children: status !== null && !status.cached ? t("notCached") : t("noMatch") }),
                    status !== null && !status.cached && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "dsm-btn dsm-btn--black", onClick: () => void doRefresh(false), children: t("refreshIndex") })
                  ] }),
                  listing.loaded.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-grid", children: listing.loaded.map((entry) => {
                    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                      MarketCard,
                      {
                        entry,
                        state: stateForEntry(entry),
                        latest: latestFor(entry),
                        favorite: favorites.has(entry.id),
                        onOpen: () => openEntry(entry),
                        onToggleFavorite: () => favorites.toggle(entry.id),
                        onInstall: () => askInstall(entry),
                        onUpdate: () => askUpdateEntry(entry),
                        runtimeVersion
                      },
                      entry.id
                    );
                  }) }),
                  listing.page !== null && listing.page.nextOffset !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { ref: sentinel, className: "dsh-market-next__sentinel", "aria-hidden": "true", children: listing.loading && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsh-market-next__spinner" }) }),
                  listing.error !== null && listing.page !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "dsh-market-next__more", onClick: retry, children: t("retry") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsm-grow", "aria-hidden": "true" }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("footer", { className: "dsh-market-next__footer", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(DataCredit, { attribution: status?.attribution, spdx: status?.spdx }) }),
                  status !== null && status.cached && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "dsh-market-next__muted", children: t("entriesLine", {
                    count: status.count.toLocaleString(),
                    date: status.generatedAt?.slice(0, 10) ?? "—"
                  }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(BackToTop, {})
              ] }) })
            ] }),
            detailEntry !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "dsh-market-next__detail-overlay", role: "presentation", onClick: closeEntry, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              "div",
              {
                className: "dsh-market-next__detail-sheet",
                role: "dialog",
                "aria-modal": "true",
                "aria-label": detailEntry.displayName || detailEntry.name || detailEntry.alias,
                onClick: (event) => event.stopPropagation(),
                children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
                  DetailView,
                  {
                    entry: detailEntry,
                    state: stateForEntry(detailEntry),
                    latest: latestFor(detailEntry),
                    onUpdate: () => askUpdateEntry(detailEntry),
                    onBack: closeEntry,
                    onAuthor: (author) => {
                      setDetailEntry(null);
                      setQuery((current3) => ({ ...current3, author, peekId: "", offset: 0 }));
                    },
                    onInstall: () => askInstall(detailEntry),
                    onUninstall: () => {
                      const bundle = bundleForEntry(detailEntry);
                      if (bundle !== void 0) askRemove(bundle);
                    },
                    onToggleEnabled: (enabled) => {
                      const bundle = bundleForEntry(detailEntry);
                      if (bundle !== void 0) void runToggle(bundle, enabled);
                    },
                    working: working !== null,
                    runtimeVersion
                  }
                )
              }
            ) }),
            settingsOpen && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              SettingsSheet,
              {
                settings,
                hostRegistry,
                onClose: () => setSettingsOpen(false),
                onSave: (next) => {
                  saveSettings(next);
                  setSettings(next);
                  setSettingsOpen(false);
                  setToast({ text: t("settingsSaved"), tone: "ok" });
                }
              }
            ),
            openRun !== null && getInstallRun(openRun) !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              InstallProgressSheet,
              {
                state: getInstallRun(openRun),
                onClose: () => {
                  forgetRun(openRun);
                  setOpenRun(null);
                },
                onRetry: () => void runInstall(getInstallRun(openRun).spec),
                onCancel: () => cancelRun(openRun)
              }
            ),
            confirm !== null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              ConfirmDialog,
              {
                request: confirm,
                busy: working !== null,
                install: confirm.kind === "install" ? {
                  registry: installAccel?.registry ?? settings.registry,
                  proxy: installAccel?.proxy ?? settings.proxy,
                  hostRegistry,
                  onChangeRegistry: (registry) => setInstallAccel((current3) => ({
                    registry,
                    proxy: current3?.proxy ?? settings.proxy
                  })),
                  onChangeProxy: (proxy) => setInstallAccel((current3) => ({
                    registry: current3?.registry ?? settings.registry,
                    proxy
                  }))
                } : confirm.kind === "add" ? {
                  registry: settings.registry,
                  hostRegistry,
                  onChangeRegistry: (registry) => {
                    const next = { ...settings, registry };
                    saveSettings(next);
                    setSettings(next);
                  }
                } : void 0,
                onCancel: () => setConfirm(null),
                onConfirm: (accepted, spec, packageName) => void confirmNow(accepted, spec, packageName)
              }
            )
          ]
        }
      );
    }
    function emptyFilters() {
      return {
        levels: [...DEFAULT_LEVELS],
        risks: [],
        kinds: [...DEFAULT_KINDS],
        topics: [],
        domains: [],
        author: "",
        health: [],
        installable: false,
        offset: 0
      };
    }
    function reasonOf(error) {
      return error instanceof Error ? error.message : String(error);
    }

    // src/bundle.tsx
    var import_jsx_runtime17 = require("react/jsx-runtime");
    var SIDEBAR_ORDER = 1;
    var NS = "dshSoMarket";
    var inject = ["slots", "locale", "remote"];
    var EN = { panel: "DSH.SO Plugin Market" };
    var DICT2 = {
      en: EN,
      zh: { panel: "DSH.SO 插件市场" },
      ja: EN,
      es: EN,
      fr: EN,
      de: EN,
      ru: EN,
      pt: EN
    };
    function report(what, error) {
      const reason = error instanceof Error ? error.message : String(error);
      console.warn(`[dsh-market-next] ${what} failed: ${reason}`);
    }
    function registerDictionary(ctx) {
      try {
        return ctx.effect(() => {
          const dispose = ctx.locale.register(NS, DICT2);
          return () => {
            try {
              dispose();
            } catch {
            }
          };
        }, "dsh-market-next: dictionaries") !== void 0;
      } catch (error) {
        report("dictionary registration", error);
        return false;
      }
    }
    function apply(ctx) {
      try {
        setLang(loadSavedLang() ?? resolveLang(ctx.locale.getLocale().active));
      } catch {
      }
      registerDictionary(ctx);
      try {
        ctx.effect(() => {
          const styles = [panel_default, market_default].filter((text) => typeof text === "string" && text !== "").join("\n");
          if (styles === "") return () => {
          };
          const style = document.createElement("style");
          style.setAttribute("data-dsh-market-next", "");
          style.textContent = styles;
          document.head.appendChild(style);
          return () => {
            style.remove();
          };
        }, "dsh-market-next: styles");
      } catch (error) {
        report("stylesheet injection", error);
      }
      let live = createController(ctx);
      const controller = {
        get available() {
          return live.available;
        },
        listBundles: () => live.listBundles(),
        install: (spec, options) => live.install(spec, options),
        onInstallLog: (listener) => live.onInstallLog(listener),
        onBundlesChanged: (listener) => live.onBundlesChanged(listener),
        registries: () => live.registries(),
        cancelInstall: (requestId) => live.cancelInstall(requestId),
        remove: (name) => live.remove(name),
        setEnabled: (name, enabled) => live.setEnabled(name, enabled),
        listVersions: (name) => live.listVersions(name),
        updateBundle: (name, version) => live.updateBundle(name, version)
      };
      try {
        const scope = ctx.inject(["remote", "remote.pluginManager"], (scoped) => {
          live = createController(scoped);
        });
        ctx.effect(() => scope, "dsh-market-next: plugin manager");
      } catch (error) {
        report("plugin manager scope", error);
      }
      const sidebarLabel = () => {
        const text = t("sidebarMarket");
        return text !== "sidebarMarket" ? text : "插件市场";
      };
      try {
        ctx.slots.inject(
          "sidebar.footer.action",
          () => ctx.slots.register(
            {
              name: "sidebar.footer.action",
              id: PANEL_ID,
              order: SIDEBAR_ORDER
            },
            (props) => {
              (0, import_react23.useSyncExternalStore)(subscribeLang, getLang, getLang);
              return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
                "button",
                {
                  type: "button",
                  className: `dsh-market-next-footer-entry${props.wide ? "" : " is-rail"}`,
                  title: sidebarLabel(),
                  "aria-label": sidebarLabel(),
                  onClick: () => {
                    try {
                      selectPanel?.(PANEL_ID);
                    } catch (error) {
                      report("open from the sidebar footer", error);
                    }
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(MarketIcon, { size: props.wide ? 18 : 20 }),
                    props.wide && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "dsh-market-next-footer-entry-label", children: sidebarLabel() })
                  ]
                }
              );
            }
          )
        );
      } catch (error) {
        report("sidebar footer registration", error);
      }
      try {
        ctx.slots.inject(
          "main",
          () => ctx.slots.register(
            {
              name: "main",
              key: PANEL_ID,
              inject: () => ({ controller })
            },
            MarketPanel
          )
        );
      } catch (error) {
        report("panel registration", error);
      }
      let selectPanel = null;
      try {
        const scope = ctx.inject(["layout"], (scoped) => {
          selectPanel = (panelId) => scoped.layout.selectPanel(panelId);
        });
        ctx.effect(() => scope, "dsh-market-next: layout");
      } catch (error) {
        report("layout scope", error);
      }
      try {
        ctx.slots.inject(
          "plugins.add.actions",
          () => ctx.slots.register(
            { name: "plugins.add.actions", id: `${PANEL_ID}.add`, order: 10 },
            (props) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              AddFromMarketAction,
              {
                onDismiss: props.onDismiss,
                onOpen: () => {
                  try {
                    selectPanel?.(PANEL_ID);
                  } catch (error) {
                    report("open from the plugins page", error);
                  }
                }
              }
            )
          )
        );
      } catch (error) {
        report("add-action registration", error);
      }
      try {
        ctx.slots.inject(
          "plugins.tab",
          () => ctx.slots.register(
            { name: "plugins.tab", id: PANEL_ID, order: -10, label: sidebarLabel, locale: NS },
            () => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(MarketPanel, { controller, embedded: true })
          )
        );
      } catch (error) {
        report("plugins page tab registration", error);
      }
      try {
        ctx.effect(() => installHashNavigation(ctx), "dsh-market-next: hash navigation");
      } catch (error) {
        report("hash navigation", error);
      }
    }

    return module.exports;
  },
});
