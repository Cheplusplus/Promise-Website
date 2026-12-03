(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const year = document.getElementById('year');
  const galleryViewer = document.querySelector('.gallery-viewer');

  if (year) year.textContent = new Date().getFullYear();

  if (galleryViewer instanceof HTMLDialogElement) {
    const viewerImage = galleryViewer.querySelector('.gallery-viewer-image');
    const closeButton = galleryViewer.querySelector('.gallery-viewer-close');

    if (viewerImage && closeButton) {
      document.querySelectorAll('.gallery-grid a.gallery-item, .promoters-grid a.promoter-card').forEach((link) => {
        link.addEventListener('click', (event) => {
          const thumbnail = link.querySelector('img');
          if (!thumbnail) return;

          event.preventDefault();
          viewerImage.src = link.href;
          viewerImage.alt = thumbnail.alt;
          galleryViewer.showModal();
        });
      });

      closeButton.addEventListener('click', () => galleryViewer.close());
      galleryViewer.addEventListener('click', (event) => {
        if (event.target === galleryViewer) galleryViewer.close();
      });
    }
  }

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('open');
    };

    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      navMenu.classList.toggle('open', !open);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.classList.contains('open')) return;
      if (navMenu.contains(event.target) || navToggle.contains(event.target)) return;
      closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

  const pricing = window.PULSE_PRICING;
  const estimateRoot = document.getElementById('estimate-form');

  if (pricing && estimateRoot) {
    const rolesWrap = document.getElementById('estimate-roles');
    const hoursField = document.getElementById('estimate-hours');
    const daysField = document.getElementById('estimate-days');
    const weekendField = document.getElementById('estimate-weekend');
    const addRoleButton = document.getElementById('estimate-add-role');
    const totalOutput = document.getElementById('estimate-total');
    const quickTotalOutput = document.getElementById('estimate-quick-total');
    const taxOutput = document.getElementById('estimate-tax');
    const breakdownOutput = document.getElementById('estimate-breakdown');
    const submitButton = document.getElementById('estimate-submit');
    const whatsappLink = document.getElementById('estimate-whatsapp');
    const minNote = document.getElementById('estimate-min-note');
    const staffSummaryField = document.getElementById('estimate-staff-summary');
    const hoursSummaryField = document.getElementById('estimate-hours-summary');
    const estimateSummaryField = document.getElementById('estimate-summary-field');

    const roles = (pricing.roles || []).filter((role) => role.active !== false);

    const currency = new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      maximumFractionDigits: 0
    });
    const quantity = new Intl.NumberFormat('en-ZA', { maximumFractionDigits: 1 });

    const money = (value) => currency.format(Math.round(value));
    const formatQuantity = (value) => quantity.format(value);
    const minHours = Math.max(1, Number(pricing.minimumHours) || 1);
    const bookingFee = Math.max(0, Number(pricing.bookingFee) || 0);
    const weekendUpliftPercent = Math.max(0, Number(pricing.weekendUpliftPercent) || 0);
    const vatPercent = Math.max(0, Number(pricing.vatPercent) || 0);
    const defaultHours = Math.max(minHours, Number(pricing.defaultHours) || minHours);
    const defaultDays = Math.max(1, Math.round(Number(pricing.defaultDays) || 1));
    const defaultStaff = Math.max(1, Math.round(Number(pricing.defaultStaffPerRole) || 1));

    if (!roles.length) return;

    const roleOptions = roles
      .map((role) => `<option value="${role.id}">${role.label} - ${money(Number(role.ratePerHour) || 0)}</option>`)
      .join('');

    const getRole = (id) => roles.find((role) => role.id === id) || roles[0];

    const getRows = () => Array.from(rolesWrap.querySelectorAll('[data-estimate-row]')).map((row) => {
      const staffInput = row.querySelector('.estimate-staff');
      const staffValue = parseInt(staffInput.value, 10);
      const staff = Number.isFinite(staffValue) ? Math.min(500, Math.max(1, staffValue)) : 1;

      return {
        role: getRole(row.querySelector('.estimate-role-select').value),
        staff
      };
    });

    const calculate = () => {
      const hoursValue = Number(hoursField.value);
      const daysValue = parseInt(daysField.value, 10);
      const hours = Math.min(24, Math.max(minHours, Number.isFinite(hoursValue) ? hoursValue : minHours));
      const days = Math.min(365, Math.max(1, Number.isFinite(daysValue) ? daysValue : 1));
      const weekend = weekendField.checked;

      const lines = getRows().map(({ role, staff }) => {
        const rate = Math.max(0, Number(role.ratePerHour) || 0);

        return {
          role,
          staff,
          hours,
          days,
          rate,
          amount: Math.round(rate * staff * hours * days)
        };
      });

      const staffSubtotal = lines.reduce((sum, line) => sum + line.amount, 0);
      const uplift = weekend ? Math.round(staffSubtotal * weekendUpliftPercent / 100) : 0;
      const subtotal = staffSubtotal + uplift + bookingFee;
      const vat = Math.round(subtotal * vatPercent / 100);

      return {
        lines,
        hours,
        days,
        weekend,
        staffSubtotal,
        uplift,
        subtotal,
        vat,
        total: subtotal + vat
      };
    };

    const buildSummaryText = (estimate) => {
      const summary = estimate.lines.map((line) =>
        `${line.staff} x ${line.role.label} at ${money(line.rate)}/hr for ${formatQuantity(line.hours)} hrs/day x ${line.days} day${line.days === 1 ? '' : 's'} = ${money(line.amount)}`
      );

      if (estimate.uplift > 0) {
        summary.push(`Weekend/public holiday uplift (${formatQuantity(weekendUpliftPercent)}%) = ${money(estimate.uplift)}`);
      }

      if (bookingFee > 0) {
        summary.push(`Booking & coordination fee = ${money(bookingFee)}`);
      }

      if (estimate.vat > 0) {
        summary.push(`VAT (${formatQuantity(vatPercent)}%) = ${money(estimate.vat)}`);
      }

      summary.push(`Estimated total${estimate.vat > 0 ? ' including VAT' : ''} = ${money(estimate.total)}`);
      summary.push('This is an instant estimate only and still needs to be confirmed.');

      return summary.join('\n');
    };

    const updateWhatsAppLink = (estimate) => {
      if (!whatsappLink) return;

      const message = [
        'Hi Pulse Promotions SA, I would like to confirm this instant estimate:',
        '',
        buildSummaryText(estimate),
        '',
        'Please confirm availability and the final quote.'
      ].join('\n');

      whatsappLink.href = `https://wa.me/27678630876?text=${encodeURIComponent(message)}`;
    };

    const updateRemoveButtons = () => {
      const rows = rolesWrap.querySelectorAll('[data-estimate-row]');

      rows.forEach((row) => {
        const button = row.querySelector('.estimate-remove');
        if (button) button.disabled = rows.length <= 1;
      });
    };

    const syncHiddenFields = (estimate) => {
      const staffSummary = estimate.lines
        .map((line) => `${line.staff} ${line.role.label}${line.staff === 1 ? '' : 's'}`)
        .join(', ');
      const hoursSummary = `${formatQuantity(estimate.hours)} hours per day${estimate.days > 1 ? ` x ${estimate.days} days` : ''}`;

      if (staffSummaryField) staffSummaryField.value = staffSummary;
      if (hoursSummaryField) hoursSummaryField.value = hoursSummary;
      if (estimateSummaryField) estimateSummaryField.value = buildSummaryText(estimate);
    };

    const render = () => {
      const estimate = calculate();
      const items = estimate.lines.map((line) => `
        <li>
          <span>${line.role.label}<small>${money(line.rate)}/hr x ${line.staff} staff x ${formatQuantity(line.hours)} hrs x ${line.days} day${line.days === 1 ? '' : 's'}</small></span>
          <strong>${money(line.amount)}</strong>
        </li>
      `);

      totalOutput.textContent = money(estimate.total);
      if (quickTotalOutput) quickTotalOutput.textContent = money(estimate.total);
      taxOutput.textContent = estimate.vat > 0
        ? `Including VAT at ${formatQuantity(vatPercent)}%`
        : 'No VAT added';

      if (estimate.uplift > 0) {
        items.push(`
          <li>
            <span>Weekend / public holiday uplift<small>${formatQuantity(weekendUpliftPercent)}% of staff cost</small></span>
            <strong>${money(estimate.uplift)}</strong>
          </li>
        `);
      }

      if (bookingFee > 0) {
        items.push(`
          <li>
            <span>Booking &amp; coordination fee<small>Once-off</small></span>
            <strong>${money(bookingFee)}</strong>
          </li>
        `);
      }

      if (estimate.vat > 0) {
        items.push(`
          <li>
            <span>VAT<small>${formatQuantity(vatPercent)}%</small></span>
            <strong>${money(estimate.vat)}</strong>
          </li>
        `);
      }

      breakdownOutput.innerHTML = items.join('');
      syncHiddenFields(estimate);
      updateWhatsAppLink(estimate);
      updateRemoveButtons();
    };

    let rowSequence = 0;

    const addRow = (roleId, staff) => {
      rowSequence += 1;
      const row = document.createElement('div');
      row.className = 'estimate-role-row';
      row.setAttribute('data-estimate-row', '');
      row.innerHTML = `
        <label class="field">
          <span>Role</span>
          <select id="estimate-role-${rowSequence}" class="estimate-role-select">${roleOptions}</select>
        </label>
        <label class="field">
          <span>Staff</span>
          <input id="estimate-staff-${rowSequence}" class="estimate-staff" type="number" inputmode="numeric" min="1" max="500" step="1" value="${staff}">
        </label>
        <button class="estimate-remove" type="button" aria-label="Remove this role">&times;</button>
      `;

      const select = row.querySelector('.estimate-role-select');
      select.value = roles.some((role) => role.id === roleId) ? roleId : roles[0].id;
      rolesWrap.appendChild(row);
      render();
    };

    addRoleButton.addEventListener('click', () => {
      addRow(roles[0].id, 1);
      const rows = rolesWrap.querySelectorAll('[data-estimate-row]');
      const lastRow = rows[rows.length - 1];
      if (lastRow) lastRow.querySelector('.estimate-role-select').focus();
    });

    rolesWrap.addEventListener('input', (event) => {
      if (event.target.matches('.estimate-staff')) render();
    });

    rolesWrap.addEventListener('change', (event) => {
      if (event.target.matches('.estimate-role-select')) render();
    });

    rolesWrap.addEventListener('focusout', (event) => {
      if (!event.target.matches('.estimate-staff')) return;

      const value = parseInt(event.target.value, 10);
      const normalised = Number.isFinite(value) ? Math.min(500, Math.max(1, value)) : 1;

      if (event.target.value !== String(normalised)) {
        event.target.value = String(normalised);
        render();
      }
    });

    rolesWrap.addEventListener('click', (event) => {
      const button = event.target.closest('.estimate-remove');
      if (!button || button.disabled) return;

      const row = button.closest('[data-estimate-row]');
      if (!row || rolesWrap.querySelectorAll('[data-estimate-row]').length <= 1) return;

      row.remove();
      render();
    });

    hoursField.addEventListener('input', render);
    hoursField.addEventListener('change', render);
    hoursField.addEventListener('blur', () => {
      const value = Number(hoursField.value);
      const normalised = Number.isFinite(value) ? Math.min(24, Math.max(minHours, value)) : minHours;

      if (hoursField.value !== String(normalised)) {
        hoursField.value = String(normalised);
        render();
      }
    });

    daysField.addEventListener('input', render);
    daysField.addEventListener('change', render);
    daysField.addEventListener('blur', () => {
      const value = parseInt(daysField.value, 10);
      const normalised = Number.isFinite(value) ? Math.min(365, Math.max(1, value)) : 1;

      if (daysField.value !== String(normalised)) {
        daysField.value = String(normalised);
        render();
      }
    });

    weekendField.addEventListener('change', render);

    estimateRoot.addEventListener('submit', () => {
      syncHiddenFields(calculate());

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending Your Request...';
      }
    });

    const feeNote = bookingFee > 0 ? ` A once-off ${money(bookingFee)} booking and coordination fee is included.` : '';
    if (minNote) {
      minNote.textContent = `A ${formatQuantity(minHours)}-hour minimum applies per staff member per day.${feeNote}`;
    }

    hoursField.value = String(defaultHours);
    daysField.value = String(defaultDays);
    addRow(roles[0].id, defaultStaff);
  }

})();
