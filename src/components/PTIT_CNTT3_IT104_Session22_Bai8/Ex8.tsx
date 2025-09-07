import React from 'react'

function Ex8() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <form style={{ width: "350px" }}>
        <h1>Đăng ký tài khoản</h1>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div>Email</div>
            <input type="text" />
          </div>
          <div>
            <div>Mật khẩu</div>
            <input type="password" />
          </div>
        </div>
        <div>
          <div>Họ và tên</div>
          <input
            style={{ width: "98%" }}
            type="text"
            placeholder="Vi du: Nguyen Van A"
          />
        </div>
        <div>
          <div>Địa chỉ</div>
          <input
            style={{ width: "98%" }}
            type="text"
            placeholder="Vi du: 123 Nguyen Van B, Q1, TP.HCM"
          />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div>Thành phố</div>
            <select id="">
              <option value="">Hà Nội</option>
            </select>
          </div>
          <div>
            <div>Quận</div>
            <select id="">
              <option value="">Hà Đông</option>
            </select>
          </div>
          <div>
            <div>Mã bưu điện</div>
            <input type="text" />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center"}}>
          <button type="submit" style={{background: "blue", color: "white", border: "none", borderRadius: "5px"}}>Submit</button>
        </div>
      </form>
    </div>
  )
}

export default Ex8
