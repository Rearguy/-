/**
 * 효과적인 논문 쓰기 - 수강 신청 수집용 Google Apps Script
 * 랜딩페이지의 신청 폼 데이터를 구글 스프레드시트에 한 줄씩 자동 저장합니다.
 *
 * 사용법은 google-sheets-연동가이드.md 파일을 참고하세요.
 */

// ====== 설정: 본인 스프레드시트 ID를 여기에 붙여넣으세요 ======
// 스프레드시트 주소 https://docs.google.com/spreadsheets/d/【이 부분】/edit 에서
// d/ 와 /edit 사이의 긴 문자열이 ID 입니다.
var SHEET_ID = "1Ozp5ubdfQCgx5E7qzquJ0XD6aFqRemdFsLEv3AVrKrk";
var SHEET_NAME = "신청자";

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000); // 동시 신청 시 줄이 겹치지 않도록 잠금

  try {
    var sheet = getSheet_();
    var p = (e && e.parameter) ? e.parameter : {}; // 폼에서 보낸 값들

    sheet.appendRow([
      new Date(),            // 서버 기준 접수 시각
      p.course || "",
      p.name || "",
      p.contact || "",
      p.email || "",
      p.role || ""
    ]);

    return json_({ result: "success" });

  } catch (err) {
    return json_({ result: "error", message: String(err) });

  } finally {
    lock.releaseLock();
  }
}

/** 시트를 ID로 직접 열고, 없으면 헤더와 함께 새로 만든다. */
function getSheet_() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["접수시각", "강의명", "이름", "연락처", "이메일", "구분"]);
  }
  return sheet;
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// (선택) 브라우저에서 URL을 직접 열어 정상 배포되었는지 확인하는 용도
function doGet() {
  return ContentService
    .createTextOutput("신청 수집 서버가 정상 동작 중입니다.")
    .setMimeType(ContentService.MimeType.TEXT);
}

/**
 * ★ 연동 디버깅용: 편집기 상단에서 이 함수를 선택해 [실행] 해보세요.
 * - 성공하면: 시트에 '테스트' 줄이 추가됩니다 → 코드/권한/ID 정상.
 *   (이 경우 시트가 안 쌓이면 '배포(웹앱) 설정' 문제입니다.)
 * - 실패하면: 오류 메시지가 뜹니다 → SHEET_ID 또는 권한 승인 문제.
 */
function testAppend() {
  var sheet = getSheet_();
  sheet.appendRow([new Date(), "테스트 강의", "테스트 사용자", "010-0000-0000", "test@email.com", "전공의"]);
  Logger.log("테스트 줄 추가 완료! 시트를 확인하세요.");
}
