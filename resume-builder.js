let cvPhotoData = "";

function previewPhoto(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        if (file.size > 2 * 1024 * 1024) {
            alert("Kripya 2MB se chhoti image chunein.");
            input.value = "";
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            cvPhotoData = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function addEdu() {
    const container = document.getElementById('edu-list');
    const div = document.createElement('div');
    div.className = 'cv-card-item';
    div.innerHTML = 
        '<input type="text" class="e_name" placeholder="Exam" aria-label="Exam Name">' +
        '<input type="text" class="e_board" placeholder="Board / University" aria-label="Board">' +
        '<input type="text" class="e_year" placeholder="Year" aria-label="Passing Year">' +
        '<input type="text" class="e_mark" placeholder="% Marks" aria-label="Marks">' +
        '<button type="button" class="cv-btn-remove" onclick="removeEdu(this)" title="Remove Entry" aria-label="Remove Qualification">&#10005;</button>';
    container.appendChild(div);
}

function removeEdu(btn) {
    const item = btn.closest('.cv-card-item');
    if (document.querySelectorAll('.cv-card-item').length > 1) {
        item.remove();
    } else {
        item.querySelectorAll('input').forEach(function(input) {
            input.value = '';
        });
    }
}

function formatDob(dateStr) {
    if (!dateStr) return "";
    const p = dateStr.split('-');
    if (p.length === 3) return p[2] + "/" + p[1] + "/" + p[0];
    return dateStr;
}

function downloadResumePDF() {
    const name = document.getElementById('cv_name').value.trim();
    if (!name) {
        alert("Pehle apna poora naam likhiye!");
        document.getElementById('cv_name').focus();
        return;
    }

    let eduRows = "";
    document.querySelectorAll('.cv-card-item').forEach(function(row) {
        const inputs = row.querySelectorAll('input');
        const exam = inputs[0].value.trim();
        const board = inputs[1].value.trim();
        const year = inputs[2].value.trim();
        const marks = inputs[3].value.trim();

        if (exam || board || year || marks) {
            eduRows += '<tr>' +
                '<td style="text-align:center; padding:7px 10px; border:1px solid #111;">' + (exam || '-') + '</td>' +
                '<td style="text-align:center; padding:7px 10px; border:1px solid #111;">' + (board || '-') + '</td>' +
                '<td style="text-align:center; padding:7px 10px; border:1px solid #111;">' + (year || '-') + '</td>' +
                '<td style="text-align:center; padding:7px 10px; border:1px solid #111;">' + (marks || '-') + '</td>' +
            '</tr>';
        }
    });

    const mobile = document.getElementById('cv_mobile').value.trim();
    const email = document.getElementById('cv_email').value.trim();
    const address = document.getElementById('cv_address').value.trim();
    const father = document.getElementById('cv_father').value.trim();
    const dob = formatDob(document.getElementById('cv_dob').value);
    const gender = document.getElementById('cv_gender').value;
    const category = document.getElementById('cv_category').value;
    const lang = document.getElementById('cv_lang').value.trim();
    const exp = document.getElementById('cv_exp').value.trim() || 'Fresher';
    const place = document.getElementById('cv_place').value.trim();
    const signName = document.getElementById('cv_sign_name').value.trim() || name;

    const contactParts = [];
    if (mobile) contactParts.push('<b>Mob:</b> ' + mobile);
    if (email) contactParts.push('<b>Email:</b> ' + email);

    // Iframe setup
    let printFrame = document.getElementById('cv-isolated-frame');
    if (!printFrame) {
        printFrame = document.createElement('iframe');
        printFrame.id = 'cv-isolated-frame';
        printFrame.style.position = 'fixed';
        printFrame.style.right = '0';
        printFrame.style.bottom = '0';
        printFrame.style.width = '0';
        printFrame.style.height = '0';
        printFrame.style.border = '0';
        document.body.appendChild(printFrame);
    }

    const doc = printFrame.contentWindow.document;
    doc.open();

    // Isolated Clean Resume Document Assembly
    let output = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Resume - ' + name + '</title>';
    output += '<style>';
    output += '@page { size: A4 portrait; margin: 15mm; }';
    output += '* { box-sizing: border-box; margin: 0; padding: 0; }';
    output += 'body { font-family: "Times New Roman", Times, serif; color: #000; background: #fff; line-height: 1.45; padding: 10px; }';
    output += 'h1 { font-size: 24px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }';
    output += '.header-box { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #000; padding-bottom: 12px; }';
    output += '.section-heading { background: #f1f5f9; padding: 4px 8px; font-size: 14px; font-weight: bold; border-left: 4px solid #000; margin: 16px 0 8px 0; text-transform: uppercase; }';
    output += 'table { width: 100%; border-collapse: collapse; }';
    output += '.academic-table th, .academic-table td { border: 1px solid #111; padding: 7px; text-align: center; font-size: 13px; }';
    output += '.academic-table th { background: #f8fafc; font-weight: bold; }';
    output += '.profile-table td { padding: 4px 0; font-size: 13.5px; }';
    output += '.declaration { font-size: 13px; text-align: justify; margin-top: 16px; }';
    output += '.footer-sig { margin-top: 45px; display: flex; justify-content: space-between; align-items: flex-end; font-size: 13.5px; page-break-inside: avoid; }';
    output += '</style></head><body>';

    // Header Content
    output += '<div class="header-box">';
    output += '<div style="flex:1;"><h1>' + name + '</h1>';
    if (address) {
        output += '<p style="font-size:13.5px; margin-bottom:3px;">' + address + '</p>';
    }
    output += '<p style="font-size:13.5px;">' + contactParts.join(' &nbsp;|&nbsp; ') + '</p></div>';
    if (cvPhotoData) {
        output += '<div style="margin-left:20px;"><img src="' + cvPhotoData + '" alt="Photo" style="width:105px; height:125px; border:1px solid #000; object-fit:cover; display:block;"></div>';
    }
    output += '</div>';

    // Career Objective
    output += '<div><div class="section-heading">Career Objective / Experience</div>';
    output += '<p style="font-size:13.5px; padding-left:4px; text-align:justify;">' + exp + '</p></div>';

    // Academic Qualifications
    output += '<div style="page-break-inside: avoid;"><div class="section-heading">Academic Qualifications</div>';
    output += '<table class="academic-table"><thead><tr>';
    output += '<th>Exam Passed</th><th>Board / Council</th><th>Year</th><th>% Marks / Div</th>';
    output += '</tr></thead><tbody>';
    output += (eduRows || '<tr><td colspan="4">No educational details added.</td></tr>');
    output += '</tbody></table></div>';

    // Personal Profile
    output += '<div style="page-break-inside: avoid;"><div class="section-heading">Personal Profile</div>';
    output += '<table class="profile-table">';
    if (father) output += '<tr><td width="26%"><b>Father\'s Name</b></td><td>: ' + father + '</td></tr>';
    if (dob) output += '<tr><td><b>Date of Birth</b></td><td>: ' + dob + '</td></tr>';
    if (gender) output += '<tr><td><b>Gender</b></td><td>: ' + gender + '</td></tr>';
    if (category) output += '<tr><td><b>Category</b></td><td>: ' + category + '</td></tr>';
    if (lang) output += '<tr><td><b>Languages Known</b></td><td>: ' + lang + '</td></tr>';
    output += '</table></div>';

    // Declaration
    output += '<div class="declaration"><p><b>Declaration:</b> I hereby declare that all the statements made in this resume are true, complete, and correct to the best of my knowledge and belief.</p></div>';

    // Signature Area
    output += '<div class="footer-sig"><div>';
    if (place) output += 'Place: ' + place + '<br>';
    output += 'Date: ' + new Date().toLocaleDateString('en-GB') + '</div>';
    output += '<div style="text-align:center;"><div style="min-width:180px; border-top:1px dashed #000; margin-bottom:5px;"></div><span>Signature</span><br><b style="text-transform:uppercase;">(' + signName + ')</b></div>';
    output += '</div>';

    output += '</body></html>';

    doc.write(output);
    doc.close();

    setTimeout(function() {
        printFrame.contentWindow.focus();
        printFrame.contentWindow.print();
    }, 350);
}
