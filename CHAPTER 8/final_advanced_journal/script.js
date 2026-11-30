document.addEventListener('DOMContentLoaded', function() {

    const dateInput = document.getElementById('journalDate');
    const refNoInput = document.getElementById('refNo');
    const descriptionInput = document.getElementById('description');
    const accountInput = document.getElementById('account');
    const debitInput = document.getElementById('debit');
    const creditInput = document.getElementById('credit');

    const addTransactionBtn = document.getElementById('addTransactionBtn');
    const saveJournalBtn = document.getElementById('saveJournalBtn');

    const journalForm = document.getElementById('journalForm');
    const tableBody = document.getElementById('transactionTableBody');

    const dateError = document.getElementById('journalDateError');
    const refNoError = document.getElementById('refNoError');
    const descriptionError = document.getElementById('descriptionError');
    const accountError = document.getElementById('accountError');
    const debitError = document.getElementById('debitError');
    const creditError = document.getElementById('creditError');

    let validationAttempted = false;

    function showError(input, errorElement, message) {
        errorElement.textContent = message;
        input.classList.add('invalid');
    }

    function clearError(input, errorElement) {
        errorElement.textContent = '';
        input.classList.remove('invalid');
    }

    function validateRequired(input, errorElement, message) {
        if (input.value.trim() === '') {
            showError(input, errorElement, message);
            return false;
        }

        clearError(input, errorElement);
        return true;
    }

    function validateDate() {
        if (dateInput.value === '') {
            showError(dateInput, dateError, 'Date is required.');
            return false;
        }

        const today = new Date();
        const todayString =
            today.getFullYear() + '-' +
            String(today.getMonth() + 1).padStart(2, '0') + '-' +
            String(today.getDate()).padStart(2, '0');

        if (dateInput.value > todayString) {
            showError(dateInput, dateError, 'Date cannot be later than today.');
            return false;
        }

        clearError(dateInput, dateError);
        return true;
    }

    function validateDebitCredit() {
        const debitValue = debitInput.value.trim();
        const creditValue = creditInput.value.trim();

        const hasDebit = debitValue !== '';
        const hasCredit = creditValue !== '';

        if (!hasDebit && !hasCredit) {
            showError(debitInput, debitError, 'Please enter Debit or Credit.');
            showError(creditInput, creditError, 'Please enter Debit or Credit.');
            return false;
        }

        if (hasDebit && hasCredit) {
            showError(debitInput, debitError, 'Only Debit OR Credit can be filled.');
            showError(creditInput, creditError, 'Only Debit OR Credit can be filled.');
            return false;
        }

        if (hasDebit && Number(debitValue) <= 0) {
            showError(debitInput, debitError, 'Debit must be greater than 0.');
            clearError(creditInput, creditError);
            return false;
        }

        if (hasCredit && Number(creditValue) <= 0) {
            showError(creditInput, creditError, 'Credit must be greater than 0.');
            clearError(debitInput, debitError);
            return false;
        }

        clearError(debitInput, debitError);
        clearError(creditInput, creditError);

        return true;
    }

    function validateForm() {
        let isValid = true;

        if (!validateDate()) isValid = false;

        if (!validateRequired(
            refNoInput,
            refNoError,
            'Reference Number is required.'
        )) isValid = false;

        if (!validateRequired(
            descriptionInput,
            descriptionError,
            'Description is required.'
        )) isValid = false;

        if (!validateRequired(
            accountInput,
            accountError,
            'Please select an account.'
        )) isValid = false;

        if (!validateDebitCredit()) isValid = false;

        return isValid;
    }

    function formatRupiah(value) {
        return new Intl.NumberFormat('id-ID').format(value);
    }

    function clearForm() {
        journalForm.reset();

        const errorFields = [
            [dateInput, dateError],
            [refNoInput, refNoError],
            [descriptionInput, descriptionError],
            [accountInput, accountError],
            [debitInput, debitError],
            [creditInput, creditError]
        ];

        errorFields.forEach(function(field) {
            clearError(field[0], field[1]);
        });

        validationAttempted = false;
    }

    function addTransactionRow() {
        const newRow = document.createElement('tr');

        const values = [
            dateInput.value,
            refNoInput.value.trim(),
            descriptionInput.value.trim(),
            accountInput.value,
            debitInput.value === ''
                ? '-'
                : formatRupiah(Number(debitInput.value)),
            creditInput.value === ''
                ? '-'
                : formatRupiah(Number(creditInput.value))
        ];

        values.forEach(function(value) {
            const cell = document.createElement('td');
            cell.textContent = value;
            newRow.appendChild(cell);
        });

        const actionCell = document.createElement('td');
        const deleteButton = document.createElement('button');

        deleteButton.textContent = 'Delete';
        deleteButton.type = 'button';
        deleteButton.className = 'delete-btn';

        deleteButton.addEventListener('click', function() {
            this.parentNode.parentNode.remove();
        });

        actionCell.appendChild(deleteButton);
        newRow.appendChild(actionCell);

        tableBody.appendChild(newRow);
    }

    addTransactionBtn.addEventListener('click', function() {
        validationAttempted = true;

        if (!validateForm()) {
            return;
        }

        addTransactionRow();
        clearForm();
    });

    saveJournalBtn.addEventListener('click', function() {

        const currentInputs = [
            dateInput.value,
            refNoInput.value,
            descriptionInput.value,
            accountInput.value,
            debitInput.value,
            creditInput.value
        ];

        const hasCurrentInput = currentInputs.some(function(value) {
            return value.trim() !== '';
        });

        if (hasCurrentInput) {
            validationAttempted = true;

            if (!validateForm()) {
                return;
            }

            addTransactionRow();

        } else if (tableBody.children.length === 0) {
            validationAttempted = true;
            validateForm();
            return;
        }

        alert('Journal successfully saved!');

        tableBody.innerHTML = '';
        clearForm();
    });

    debitInput.addEventListener('input', function() {
        if (this.value !== '') {
            creditInput.value = '';
        }

        if (validationAttempted) {
            validateForm();
        }
    });

    creditInput.addEventListener('input', function() {
        if (this.value !== '') {
            debitInput.value = '';
        }

        if (validationAttempted) {
            validateForm();
        }
    });

    const formInputs = [
        dateInput,
        refNoInput,
        descriptionInput,
        accountInput,
        debitInput,
        creditInput
    ];

    formInputs.forEach(function(input) {
        input.addEventListener('input', function() {
            if (validationAttempted) {
                validateForm();
            }
        });

        input.addEventListener('change', function() {
            if (validationAttempted) {
                validateForm();
            }
        });
    });

    fetch('account_data.json')
        .then(function(response) {
            if (!response.ok) {
                throw new Error('Failed to load account data.');
            }

            return response.json();
        })

        .then(function(data) {
            accountInput.innerHTML =
                '<option value="">-- Select Account --</option>';

            data.forEach(function(account) {
                const option = document.createElement('option');

                option.value = account.name;
                option.textContent = account.code + ' - ' + account.name;

                accountInput.appendChild(option);
            });
        })

        .catch(function(error) {
            console.error('Error:', error);
            accountError.textContent = 'Unable to load account data.';
        });

});