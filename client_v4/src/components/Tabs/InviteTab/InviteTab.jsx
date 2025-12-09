import React, { useState, useRef } from 'react';
import add from '../../../assets/images/user-add.svg';
import { message, Select } from 'antd';
import './InviteTab.css';
import { InviteUser } from '../../../services/Settings';
import { jwtDecode } from 'jwt-decode';
import CreatableSelect from 'react-select/creatable';
import { useRecoilValue } from 'recoil';
import { authUserAtom, loginToken } from '../../../store/atoms/AuthUserAtoms';
import ManageMembers from './ManageMembers';

const { Option } = Select;

const InviteTab = () => {
	const [EmailList, setEmailList] = useState([]);
	const [inputValue, setInputValue] = useState('');
	const [role, setRole] = useState('Viewer');
	const [loading, setLoading] = useState(false); // For handling the loading state
	const authUser = useRecoilValue(authUserAtom);
	const jwtToken = useRecoilValue(loginToken)

	// Using ref to call GetData from ManageMembers
	const manageMembersRef = useRef(null);

	const components = {
		DropdownIndicator: null,
	};

	const createOption = label => ({
		label,
		value: label,
	});

	const handleKeyDown = event => {
		if (!inputValue) return;
		switch (event.key) {
			case 'Enter':
			case 'Tab':
			case ',':
				event.preventDefault();
				if (
					/^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm.test(
						inputValue
					) &&
					emailDomainValidation(inputValue) &&
					duplicateEmail(inputValue)
				) {
					setEmailList(prev => [...prev, createOption(inputValue)]);
					setInputValue('');
				}
		}
	};

	const emailDomainValidation = email => {
		if (
			email
				.split('@')[1]
				.includes(
					jwtDecode(jwtToken)?.organization_domain
				) == false
		) {
			message.error('Invite user in the same domain only');
		}
		return email
			.split('@')[1]
			.includes(
				jwtDecode(jwtToken)?.organization_domain
			);
	};

	const duplicateEmail = email => {
		if (EmailList != null && EmailList != undefined && EmailList.length > 0) {
			let isEmailPresent = true;
			EmailList.map(mail => {
				if (mail.value == email) {
					isEmailPresent = false;
					setInputValue('');
				}
			});
			return isEmailPresent;
		} else {
			return true;
		}
	};

	const validate = e => {
		e.preventDefault();
		let mailList = EmailList.map(mail => mail.value).toString();
		UserInvite(mailList);
	};

	/**
	 *
	 * @param {string} mailList List of the emails
	 */
	const UserInvite = async mailList => {
		setLoading(true); // Start loading
		const hide = message.loading('Inviting...'); // Show loading message
		let response = await InviteUser({
			mailList: mailList,
      		role: role,
			invited_by: authUser?.email,
			userName: jwtDecode(jwtToken)?.name.replace('|', ' '),
			organisation_id: authUser?.organisation_id
		});
		hide();
		if (response?.data?.status == 'success') {
			message.success(response.data.data);
			manageMembersRef.current?.GetData();
		} else {
			message.error(response.data.data);
		}
		setLoading(false); // Stop loading
		setEmailList('');
		setInputValue('');
	};

	return (
		<div className="invite-container">
			<label htmlFor="emailInput" className="invite-label flex">
				<img
					src={add}
					alt="add"
					style={{ paddingBottom: '5px', marginRight: '5px' }}
				/>
				Invite Members
			</label>
			<div style={{ marginTop: '15px', display: 'flex', gap: '0.5rem' }}>
				<div className="email-invite-container" style={{ flex: '1 1 0%' }}>
					<CreatableSelect
						className="creatableSelect"
						components={components}
						inputValue={inputValue}
						validate
						isClearable
						isMulti
						menuIsOpen={false}
						onChange={newValue => {
							setEmailList(newValue);
						}}
						onInputChange={newValue => {
							setInputValue(newValue);
						}}
						onKeyDown={handleKeyDown}
						placeholder="Add emails separated by commas"
						value={EmailList}
					/>
				</div>
				<div className="role-container">
					<Select
						defaultValue={role}
						style={{ width: 120, height: '100%' }}
						onChange={(value) => setRole(value)}
					>
						<Option value="Admin">Admin</Option>
						<Option value="Editor">Editor</Option>
						<Option value="Viewer">Viewer</Option>
					</Select>
				</div>
			</div>
			<div className="invite-btn">
				<button
					type="button"
					onClick={validate}
					disabled={EmailList.length === 0 || loading} // Disable button during loading
				>
					Invite
				</button>
			</div>
			<ManageMembers ref={manageMembersRef} />
		</div>
	);
};

export default InviteTab;
