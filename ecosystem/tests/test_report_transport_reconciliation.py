"""Offline report transport tests; no real network, account data, or mail."""
import importlib.util
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[2]
SCRIPTS = (
    ROOT / "reports/send-daily-admin-report.py",
    ROOT / "assessment-engine/mentor/reports/send-daily-admin-report.py",
)


class ReportTransportTests(unittest.TestCase):
    def test_both_entrypoints_reject_unsafe_transport_and_recipients(self):
        for script in SCRIPTS:
            spec = importlib.util.spec_from_file_location("report", script)
            module = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(module)
            for transport, recipient in (
                ("plain", "vervenveda@proton.me"),
                ("unknown", "vervenveda@proton.me"),
                ("starttls", "unapproved@example.invalid"),
                ("ssl", "vervenveda@proton.me,other@example.invalid"),
            ):
                with self.subTest(script=script.name, transport=transport):
                    settings = {"REPORT_SMTP_HOST": "example.invalid",
                                "REPORT_SMTP_FROM": "sender@example.invalid",
                                "REPORT_SMTP_SECURITY": transport,
                                "REPORT_TO": recipient}
                    with tempfile.TemporaryDirectory() as temp, \
                         patch.dict(module.os.environ, settings, clear=True), \
                         patch.object(module.smtplib, "SMTP") as smtp, \
                         patch.object(module.smtplib, "SMTP_SSL") as ssl_smtp:
                        with self.assertRaisesRegex(RuntimeError, "Unsupported REPORT_SMTP_SECURITY|REPORT_TO must"):
                            module.send_email("synthetic", "text", "<p>test</p>",
                                              Path(temp) / "missing.json", {}, Path(temp))
                        smtp.assert_not_called()
                        ssl_smtp.assert_not_called()

    def test_entrypoints_have_identical_committed_source(self):
        self.assertEqual(SCRIPTS[0].read_bytes(), SCRIPTS[1].read_bytes())


if __name__ == "__main__":
    unittest.main()
