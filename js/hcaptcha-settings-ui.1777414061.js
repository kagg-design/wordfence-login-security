(function($) {
	$(function() {
		var container = $('#wfls-hcaptcha-settings');
		if (!container.length || typeof WFLSVars !== 'object') {
			return;
		}

		var optionNames = {
			enabled: 'enable-hcaptcha',
			recaptchaEnabled: 'enable-auth-captcha',
			siteKey: 'hcaptcha-site-key',
			secret: 'hcaptcha-secret'
		};

		var originalValue = function(name) {
			if (window.WordfenceLSJSConstants && window.WordfenceLSJSConstants.options && window.WordfenceLSJSConstants.options.value) {
				return window.WordfenceLSJSConstants.options.value['wfls-' + name];
			}
			return undefined;
		};

		var pendingOptions = function() {
			if (!window.WFLSDataStore || !window.WFLSDataStore.$pendingOptions) {
				return null;
			}
			return window.WFLSDataStore.$pendingOptions;
		};

		var changed = function(name, value) {
			var pending = pendingOptions();
			if (!pending) {
				return;
			}
			if (value === originalValue(name)) {
				delete pending[name];
			}
			else {
				pending[name] = value;
			}
			if (window.WFLSEventEmitter) {
				window.WFLSEventEmitter.emit('pendingOptionChanged', {name: name, value: value});
			}
		};

		var setChecked = function(checked) {
			$('#wfls-enable-hcaptcha')
				.toggleClass('wfls-checked', checked)
				.attr('aria-checked', checked ? 'true' : 'false');
			$('#wfls-hcaptcha-details').toggle(checked);
		};

		var checked = function() {
			return $('#wfls-enable-hcaptcha').hasClass('wfls-checked');
		};

		var syncRecaptchaUnchecked = function() {
			var recaptchaOption = $('#wfls-option-enable-auth-captcha.wfls-option-checkbox');
			recaptchaOption.removeClass('wfls-checked').attr('aria-checked', 'false');
		};

		var syncFromOriginals = function() {
			setChecked(!!originalValue(optionNames.enabled));
			$('#input-hcaptchaSiteKey').val(originalValue(optionNames.siteKey) || '');
			$('#input-hcaptchaSecret').val(originalValue(optionNames.secret) || '');
		};

		var moveAfterRecaptcha = function() {
			var recaptchaHeading = $('#wfls-options h3').filter(function() {
				return $.trim($(this).text()) === 'reCAPTCHA';
			});
			var recaptchaBlock = recaptchaHeading.closest('.wfls-flex-row');
			if (recaptchaBlock.length) {
				container.insertAfter(recaptchaBlock);
				return true;
			}
			return false;
		};
		var attempts = 0;
		var moveTimer = setInterval(function() {
			attempts++;
			if (moveAfterRecaptcha() || attempts > 50) {
				clearInterval(moveTimer);
			}
		}, 100);

		setChecked(checked());

		container.on('click keydown', '#wfls-enable-hcaptcha', function(event) {
			if (event.type === 'keydown' && event.key !== ' ' && event.key !== 'Enter') {
				return;
			}
			event.preventDefault();
			event.stopPropagation();

			var next = !checked();
			setChecked(next);
			changed(optionNames.enabled, next);
			if (next) {
				changed(optionNames.recaptchaEnabled, false);
				syncRecaptchaUnchecked();
			}
		});

		container.on('input change', '#input-hcaptchaSiteKey', function() {
			changed(optionNames.siteKey, $(this).val());
		});

		container.on('input change', '#input-hcaptchaSecret', function() {
			changed(optionNames.secret, $(this).val());
		});

		if (window.WFLSEventEmitter) {
			window.WFLSEventEmitter.on('resetOptionControls', syncFromOriginals);
			window.WFLSEventEmitter.on('pendingOptionChanged', function(data) {
				if (data && data.name === optionNames.recaptchaEnabled && data.value) {
					setChecked(false);
					changed(optionNames.enabled, false);
				}
			});
		}
	});
})(jQuery);
