from fpdf import FPDF
import os

class PDF(FPDF):
    def header(self):
        self.set_font('Helvetica', 'B', 16)
        self.cell(0, 10, 'Application Flow Test Cases', border=False, ln=True, align='C')
        self.ln(5)

    def chapter_title(self, title):
        self.set_font('Helvetica', 'B', 14)
        self.set_fill_color(230, 230, 230)
        self.cell(0, 10, title, ln=True, align='L', fill=True)
        self.ln(2)

    def create_table(self, data):
        self.set_font('Helvetica', 'B', 10)
        # Column widths
        col_widths = [10, 50, 50, 70]
        headers = ['Step', 'Action', 'Input', 'Expected Result']
        
        # Header
        for i, header in enumerate(headers):
            self.cell(col_widths[i], 10, header, border=1, align='C')
        self.ln()
        
        # Rows
        self.set_font('Helvetica', '', 9)
        for row in data:
            # Multi-cell handling for long text
            x = self.get_x()
            y = self.get_y()
            
            # Find the max height needed for this row
            max_h = 10
            # (Simplified for now, but multi_cell is better for real tables)
            
            self.cell(col_widths[0], 10, row[0], border=1, align='C')
            self.cell(col_widths[1], 10, row[1], border=1)
            self.cell(col_widths[2], 10, row[2], border=1)
            self.cell(col_widths[3], 10, row[3], border=1)
            self.ln()
        self.ln(5)

# Test Case Data
data_registration = [
    ['1', 'Navigate to /register', 'N/A', 'Registration form is displayed.'],
    ['2', 'Enter details', 'Name, Email, Password', 'Fields filled; Button active.'],
    ['3', 'Click Register', 'Click Button', 'User created in database.'],
    ['4', 'Success Result', 'N/A', 'Redirected to Client Dashboard.']
]

data_login_client = [
    ['1', 'Navigate to /login', 'N/A', 'Login form is displayed.'],
    ['2', 'Enter Client credentials', 'Email, Password', 'Credentials entered.'],
    ['3', 'Click Login', 'Click Button', 'Auth successful.'],
    ['4', 'Success Result', 'N/A', 'Redirected to Client Dashboard.']
]

data_login_admin = [
    ['1', 'Navigate to /login', 'N/A', 'Login form is displayed.'],
    ['2', 'Enter Admin credentials', 'Email, Password', 'Credentials entered.'],
    ['3', 'Click Login', 'Click Button', 'Auth successful.'],
    ['4', 'Success Result', 'N/A', 'Redirected to Admin Dashboard.']
]

data_admin_nav = [
    ['1', 'Access /admin', 'N/A', 'Dashboard loads correctly.'],
    ['2', 'Start Round', 'Click Start New Round', 'New FL round initialized.'],
    ['3', 'Aggregate Round', 'Click Aggregate', 'Global model updated.']
]

pdf = PDF()
pdf.add_page()

pdf.chapter_title('1. User Registration Flow')
pdf.create_table(data_registration)

pdf.chapter_title('2. User Login Flow (Client)')
pdf.create_table(data_login_client)

pdf.chapter_title('3. User Login Flow (Admin)')
pdf.create_table(data_login_admin)

pdf.chapter_title('4. Admin Dashboard Navigation')
pdf.create_table(data_admin_nav)

desktop_path = r'C:\Users\LENOVO\Desktop\Flow_Test_Cases.pdf'
pdf.output(desktop_path)
print(f"PDF saved to: {desktop_path}")
