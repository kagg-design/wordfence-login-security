<?php

use WordfenceLS\Controller_Settings;

if (!defined('WORDFENCE_LS_VERSION')) { exit; }

$settings = Controller_Settings::shared();
?>
<div id="wfls-hcaptcha-settings" class="wfls-flex-row wfls-flex-row-equal-heights wfls-flex-item-xs-100">
	<div class="wfls-block wfls-always-active wfls-flex-item-full-width">
		<div class="wfls-block-header wfls-block-header-border-bottom">
			<div class="wfls-block-header-content">
				<div class="wfls-block-title">
					<h3><?php esc_html_e('hCaptcha', 'wordfence-login-security'); ?></h3>
				</div>
			</div>
		</div>
		<div class="wfls-block-content">
			<ul class="wfls-block-list">
				<li>
					<ul id="wfls-option-enable-hcaptcha">
						<li>
							<ul class="wfls-option wfls-padding-add-bottom-small">
								<li
									id="wfls-enable-hcaptcha"
									class="wfls-option-checkbox<?php echo $settings->get_bool( Controller_Settings::OPTION_ENABLE_HCAPTCHA) ? ' wfls-checked' : ''; ?>"
									role="checkbox"
									aria-checked="<?php echo $settings->get_bool( Controller_Settings::OPTION_ENABLE_HCAPTCHA) ? 'true' : 'false'; ?>"
									tabindex="0"
								>
									<i class="wfls-ion-ios-checkmark-empty" aria-hidden="true" aria-labelledby="wfls-option-enable-hcaptcha-label"></i>
								</li>
								<li class="wfls-option-title">
									<ul class="wfls-flex-vertical wfls-flex-align-left">
										<li><strong id="wfls-option-enable-hcaptcha-label"><?php esc_html_e('Enable hCaptcha on the login and user registration pages', 'wordfence-login-security'); ?></strong></li>
									</ul>
								</li>
							</ul>
						</li>
						<li id="wfls-hcaptcha-details">
							<ul class="wfls-option wfls-padding-no-top">
								<li class="wfls-option-spacer"></li>
								<li>
									<table>
										<tr id="wfls-option-hcaptcha-site-key" class="wfls-option wfls-option-text">
											<th id="wfls-option-hcaptcha-site-key-label" class="wfls-padding-add-bottom"><?php esc_html_e('hCaptcha Site Key', 'wordfence-login-security'); ?></th>
											<td class="wfls-option-text wfls-padding-add-bottom">
												<input type="text" id="input-hcaptchaSiteKey" class="wfls-form-control" value="<?php echo esc_attr($settings->get( Controller_Settings::OPTION_HCAPTCHA_SITE_KEY)); ?>" autocomplete="off">
											</td>
										</tr>
										<tr id="wfls-option-hcaptcha-secret" class="wfls-option wfls-option-text">
											<th id="wfls-option-hcaptcha-secret-label"><?php esc_html_e('hCaptcha Secret', 'wordfence-login-security'); ?></th>
											<td class="wfls-option-text">
												<input type="text" id="input-hcaptchaSecret" class="wfls-form-control" value="<?php echo esc_attr($settings->get( Controller_Settings::OPTION_HCAPTCHA_SECRET)); ?>" autocomplete="off">
											</td>
										</tr>
									</table>
								</li>
							</ul>
						</li>
					</ul>
				</li>
			</ul>
		</div>
	</div>
</div>
